# Talha Siddiqui — Interactive Full Stack Developer Portfolio

A responsive React + Vite portfolio prepared for deployment on Vercel. The build script invokes Vite through Node directly to avoid executable-link permission issues in restricted build environments.

## Features

- Custom TS monogram logo used in the header, hero and favicon
- Responsive mobile navigation
- Dark / light theme toggle
- Scroll progress indicator and reveal-on-scroll sections
- Interactive project filters
- Project detail modal (click a project card; press Escape to close)
- Copy-email button
- Floating availability indicator and back-to-top button
- Downloadable CV at `/cv.pdf`

## Run locally

```bash
npm install
npm run dev
```

## Production build

The project explicitly approves the `esbuild` install script in `package.json` because Vite uses esbuild during production builds. This is limited to that dependency.


```bash
npm run build
npm run preview
```

Vite outputs the production site to `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Select the Vite framework preset.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Before publishing

Review your contact details, CV, work dates, and every project description. Only publish work you personally contributed to and are permitted to disclose. Add public project URLs only when they are safe to share.
