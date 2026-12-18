const SITE_PATHS = new Set([
  "/mangalweds",
  "/shubhweds",
  "/dreamyvibes",
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (SITE_PATHS.has(url.pathname)) {
      url.pathname += "/";
      return Response.redirect(url, 308);
    }

    return env.ASSETS.fetch(request);
  },
};
