# Sweet Events — Cloudflare Worker

One Cloudflare Worker serves the Sweet Events home page and every invitation
template from `public/`:

- `public/index.html` — the home page (the root `index.html` is a link to it)
- `public/templates/<name>/` — one folder per template, e.g. `/templates/vrindavan/`
- `public/shared/` — files the templates share: script libraries, fonts,
  brand images, home page previews (`previews/`) and template media (`media/`)

Old brand URLs (`/mangalweds/design/…`, `/shubhweds/demo/…`,
`/dreamyvibes/templates/…`) are redirected to `/templates/…` by
`src/index.js`.

The root-level `templates` and `shared` links let a workspace-root Live Server
serve the same paths.

## Run locally

```sh
npm install
npm run dev
```

## Deploy

```sh
npm run deploy
```
