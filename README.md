# Wedding Sites Cloudflare Worker

This project serves three locally mirrored sites from one Cloudflare Worker:

- `/mangalweds/`
- `/shubhweds/`
- `/dreamyvibes/`

The corresponding files live under `public/`, each in its own folder so that
overlapping paths such as `/assets/` remain isolated.
The root-level site symlinks also let a workspace-root Live Server serve these
mirrors at the same paths. Mangal Weds previews use `/mangalweds/design/`.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Wrangler. The root page links to each mirror.

## Deploy

```sh
npm run deploy
```

The URL rewrite helper converts same-site absolute URLs and root-relative page,
script, stylesheet, and asset references to their local site prefix. External
integrations such as WhatsApp and third-party analytics remain external.
Homepage preview links open in the current tab.
