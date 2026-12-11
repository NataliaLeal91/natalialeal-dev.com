# natleal.click

Personal site of Natalia Leal, built with React, TypeScript, and Vite. Available in Spanish and English, with light and dark themes.

## Run it

```bash
npm install
npm run dev        # local server with hot reload
npm test           # unit and UI tests (Vitest + Testing Library)
npm run typecheck  # TypeScript checks
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Edit the content

All visible text lives in JSON. Components contain no copy.

| File | What it holds |
|---|---|
| `src/content/es.json` | Spanish text |
| `src/content/en.json` | English text, same keys as `es.json` |
| `src/content/links.json` | LinkedIn, GitHub, and email links (shared by both languages) |

- Change a text in **both** language files. The tests fail if their keys stop matching.
- The CV download link is `hero.cvButton.href` in each language file, so each language can point to its own PDF (for example `/cv/natalia-leal-es.pdf` in `public/cv/`).
- For the email link, use `mailto:your@address`.

## Language and theme

- Language: the visitor's last choice (ES/EN switch), otherwise Spanish for Spanish browsers and English for the rest.
- Theme: the visitor's last choice (sun/moon button), otherwise the operating system setting.

## Deploy

The site is static. `npm run build` writes it to `dist/` (Create React App used `build/`).
Hosting: Cloudflare DNS → CloudFront → private S3 bucket.

```bash
npm run build
aws s3 sync dist/ s3://<bucket> --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```
