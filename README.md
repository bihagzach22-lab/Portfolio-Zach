# Zach Leander Bihag Portfolio

Angular 15 portfolio prepared for Vercel deployment.

## What is included

- Modern responsive hero, navigation, project filter, theme toggle, CV area, contact section, and scroll progress.
- Project section updated with deployed work:
  - Mercy's Boarding House: https://mb-house.vercel.app/
  - Note Flow: https://note-flow-tau-one.vercel.app/
- Testimonials, leave-a-review, chatbot features, and the old hero video removed for a cleaner professional portfolio.
- Hero section now uses a lightweight static gradient background and remote-work positioning.
- Mobile improvements added for hero layout, buttons, project carousel, CV preview, and contact section.
- Contact form opens the visitor's email client using a prefilled `mailto:` draft and keeps a local browser backup.
- Vercel deployment config in `vercel.json` with SPA fallback to `index.html`.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

Production output is generated in:

```text
dist/zach-portfolio-v16
```

## Deploy to Vercel

Recommended settings:

```text
Framework Preset: Angular
Build command: npm run build
Output directory: dist/zach-portfolio-v16
Install command: npm install
```

The repository includes `vercel.json`, so the build command, output directory, and SPA rewrite are already declared.
