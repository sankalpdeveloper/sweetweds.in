import { copyFile, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const sites = [
  { directory: "mangalweds", hosts: ["mangalweds.in", "www.mangalweds.in"] },
  { directory: "shubhweds", hosts: ["shubhweds.in", "www.shubhweds.in"] },
  { directory: "dreamyvibes", hosts: ["dreamyvibes.in", "www.dreamyvibes.in"] },
];
const textExtensions = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".mjs",
  ".svg",
  ".webmanifest",
  ".xml",
]);

async function* walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      yield* walk(file);
    } else {
      yield file;
    }
  }
}

function rewriteText(text, site) {
  const prefix = `/${site.directory}`;

  const localizeRoot = (value) => {
    if (
      value === prefix ||
      value.startsWith(`${prefix}/`) ||
      value.startsWith(`${prefix}?`) ||
      value.startsWith(`${prefix}#`)
    ) {
      return value;
    }

    return `${prefix}${value}`;
  };

  for (const host of site.hosts) {
    const escapedHost = host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(
      new RegExp(`(?:https?:)?//${escapedHost}(?![a-z0-9.-])`, "gi"),
      prefix,
    );
  }

  text = text.replace(
    /(\b(?:href|src|poster|action|data-src|data-href|data-poster|content)\s*=\s*)(["'])(\/(?!\/)[^"']*)\2/gi,
    (_, attribute, quote, value) => `${attribute}${quote}${localizeRoot(value)}${quote}`,
  );
  text = text.replace(
    /(\bsrcset\s*=\s*)(["'])([^"']*)\2/gi,
    (_, attribute, quote, value) =>
      `${attribute}${quote}${value.replace(
        /(^|,\s*)(\/(?!\/)[^,\s]+)/g,
        (_, separator, url) => `${separator}${localizeRoot(url)}`,
      )}${quote}`,
  );
  text = text.replace(
    /(url\(\s*["']?)(\/(?!\/)[^)'" \s]*)/gi,
    (_, before, url) => `${before}${localizeRoot(url)}`,
  );

  if (/\.(?:html?|js|mjs)$/i.test(site.currentFile ?? "")) {
    text = text.replace(
      /(["'`])\/(?![/\\])([^"'`\r\n]*?)\1/g,
      (_, quote, value) => `${quote}${localizeRoot(`/${value}`)}${quote}`,
    );
  }

  if (site.directory === "mangalweds") {
    text = text.replace(
      /(["'`])\/mangalweds\/demo(?=\/|[?#"'`])/g,
      "$1/mangalweds/design",
    );
    text = text.replace(/(["'`])demo(?=\/)/g, "$1design");
  }

  return text;
}

function rewriteSiteOrigins(text, site) {
  for (const host of site.hosts) {
    const escapedHost = host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(
      new RegExp(`(?:https?:)?//${escapedHost}([^"'<>\\s]*)`, "gi"),
      (_, suffix) => {
        const pathAndQuery = site.directory === "mangalweds"
          ? (suffix || "/").replace(/^\/demo(?=\/|[?#]|$)/, "/design")
          : suffix || "/";
        const queryIndex = pathAndQuery.search(/[?#]/);
        const pathname = queryIndex < 0 ? pathAndQuery : pathAndQuery.slice(0, queryIndex);
        const query = queryIndex < 0 ? "" : pathAndQuery.slice(queryIndex);
        const localPath = pathname.endsWith("/")
          ? `${pathname}index.html`
          : pathname || "/index.html";
        return `/${site.directory}${localPath.startsWith("/") ? localPath : `/${localPath}`}${query}`;
      },
    );
  }

  return text;
}

for (const site of sites) {
  const root = path.resolve("public", site.directory);
  let updated = 0;

  for await (const file of walk(root)) {
    if (!textExtensions.has(path.extname(file).toLowerCase())) continue;

    const original = await readFile(file, "utf8");
    const rewritten = rewriteText(original, { ...site, currentFile: file });
    if (rewritten !== original) {
      await writeFile(file, rewritten);
      updated++;
    }
  }

  console.log(`${site.directory}: rewrote URLs in ${updated} files`);
}

const homepagePath = path.resolve("index.html");
let homepage = await readFile(homepagePath, "utf8");
for (const site of sites) {
  homepage = rewriteSiteOrigins(homepage, site);
}
homepage = homepage.replace(
  /(\b(?:href|src|poster|action|data-src|data-href|data-poster|content)\s*=\s*["'])public\/(mangalweds|shubhweds|dreamyvibes)(?=\/|[?#"'])/gi,
  "$1/$2",
);
homepage = homepage.replace(/(["'])\/mangalweds\/demo(?=\/|[?#"'])/gi, "$1/mangalweds/design");
homepage = homepage.replace(/(\b(?:href|src)\s*=\s*["'])public\/favicon\.svg(?=["'])/gi, "$1/favicon.svg");
homepage = homepage.replace(/\s+target=(["'])_blank\1/gi, "");
await writeFile(homepagePath, homepage);
await copyFile(homepagePath, path.resolve("public/index.html"));
