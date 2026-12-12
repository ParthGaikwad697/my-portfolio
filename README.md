# Portfolio

Professional one-page React portfolio for Parth Kailas Gaikwad. Edit copy in `src/content.js`.

## Run locally

```bash
npm install
npm run dev
```

## Free hosting

The site is a static build (`npm run build` writes `dist`). Any of these hosts can publish it on a free plan.

### GitHub Pages

1. Push this project to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

### Vercel

1. Push the project to GitHub.
2. Import the repository at [vercel.com](https://vercel.com) on the free Hobby plan.
3. Framework preset: **Vite**. Output directory: `dist`.

### Netlify or Cloudflare Pages

Build command: `npm run build`  
Publish directory: `dist`
