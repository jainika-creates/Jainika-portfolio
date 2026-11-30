# Deployment Guide

This project is pre-configured for **Vercel** (primary production deployment at `/`) and **GitHub Pages** (secondary deployment at `/Jainika-portfolio/`).

## Before You Deploy
Copy your two WorldQuant certificate PDFs into `public/certificates/`:
- `public/certificates/WorldQuant Challenge Gold Certificate.pdf`
- `public/certificates/WorldQuant Challenge Silver Certificate.pdf`

Verify locally:
```bash
npm ci
npm run build
npm run preview
```

---

## Option A: Deploy to Vercel (Primary Production Target)

`vercel.json` and `vite.config.ts` (`base: process.env.VITE_BASE_PATH || '/'`) are pre-configured for Vite with SPA rewrites:
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`

### Via Vercel CLI
```bash
vercel login
vercel link --repo https://github.com/jainika-creates/Jainika-portfolio
vercel --prod
```

### Via Vercel Dashboard
1. Visit [vercel.com/new](https://vercel.com/new) and import `jainika-creates/Jainika-portfolio`.
2. Confirm framework **Vite**, install command `npm ci`, build command `npm run build`, output directory `dist`.
3. Click **Deploy**.

---

## Option B: Deploy to GitHub Pages (Secondary Target)

`.github/workflows/deploy.yml` runs `npm run build:gh-pages` (`vite build --base=/Jainika-portfolio/`) automatically on every push to `main`.

1. Open `https://github.com/jainika-creates/Jainika-portfolio/settings/pages`.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Re-run the latest workflow in **Actions** (or push a commit to `main`).
4. Live URL: `https://jainika-creates.github.io/Jainika-portfolio/`.
