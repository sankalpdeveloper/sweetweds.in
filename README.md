# Sweet Events — Cloudflare Worker

One Cloudflare Worker serves the Sweet Events home page and every invitation
template from `public/`:

- `public/index.html` — the home page (the root `index.html` is a link to it)
- `public/templates/<site>/<name>/` — one folder per template, grouped by the brand site it
  came from, e.g. `/templates/mangalweds/vrindavan/`:
  - `dreamyvibes/` — 17 templates (opening film + `content.js`)
  - `mangalweds/` — 19 templates (one self-contained `index.html` each)
  - `shubhweds/` — 13 templates (old template-1 … template-7, with Gujarati/Hindi editions)
- `public/shared/` — files the templates share: script libraries, fonts,
  brand images, home page previews (`previews/`) and template media (`media/`)

Old brand URLs (`/mangalweds/design/…`, `/shubhweds/demo/…`,
`/dreamyvibes/templates/…`) and the earlier flat `/templates/<name>/` URLs are
redirected (301) to `/templates/<site>/<name>/` by
`src/index.js`.

The root-level `templates` and `shared` links let a workspace-root Live Server
serve the same paths.

`knowledge/templates/` describes every template, step by step, in the same
site-wise layout.

## Run locally

```sh
npm install
npm run dev
```

## Deploy

```sh
npm run deploy
```
