# Deployment Guide

This project is pre-configured for static deployment on **Vercel** or **GitHub Pages** (using `base: './'` in `vite.config.ts` and no backend or API keys).

## Before You Deploy
Copy your two WorldQuant certificate PDFs into `public/certificates/`:
- `public/certificates/WorldQuant Challenge Gold Certificate.pdf`
- `public/certificates/WorldQuant Challenge Silver Certificate.pdf`

Verify locally:
```bash
npm run build
npm run preview
```

---

## Option A: Deploy to GitHub Pages (Automated via GitHub Actions)

A workflow is already included at `.github/workflows/deploy.yml`.

1. Initialize Git and push to your GitHub repository (e.g., `Jainika-portfolio` or a new repository):
   ```bash
   git init -b main
   git add .
   git commit -m "feat: build complete developer portfolio"
   git remote add origin https://github.com/jainika-creates/<YOUR-REPO-NAME>.git
   git push -u origin main
   ```
2. Open your repository on GitHub -> **Settings** -> **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build `dist/` and publish your live URL at `https://jainika-creates.github.io/<YOUR-REPO-NAME>/`.

---

## Option B: Deploy to Vercel

A `vercel.json` configuration is already included.

### Via Vercel Dashboard (Recommended)
1. Push this project to GitHub (`jainika-creates`).
2. Visit [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects Vite (`npm run build`, output directory `dist`). Click **Deploy**.

### Via Vercel CLI
```bash
npm install -g vercel
vercel --prod
```
