# Youkata Website

Official VitePress website for [youkata-app.github.io](https://youkata-app.github.io).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Replacing Screenshot Placeholders

All placeholder images live in [`docs/public/placeholders/`](docs/public/placeholders/README.md). Each SVG displays its exact filename, recommended dimensions, and what screenshot to capture. Replace each placeholder with your real screenshot (keeping the same filename or updating the reference in Markdown).

## GitHub Pages Setup

After pushing to `youkata-app/youkata-app.github.io`, open **Settings → Pages** and set **Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds on every push and refreshes release metadata daily at 06:00 UTC.
