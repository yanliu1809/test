# Oliver Wen — Portfolio (Vite + React)

This is a lightweight React single‑page site ready for GitHub Pages. Tailwind CSS is loaded via CDN in `index.html`.

## Quick start (local)
```bash
npm ci
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Deploy to GitHub Pages
1) Create a new **GitHub repo** (any name, e.g. `portfolio`).  
2) **Update** `vite.config.ts` — set:
```ts
export default defineConfig({
  plugins: [react()],
  base: '/REPO_NAME/', // replace with your repository name, e.g. '/portfolio/'
})
```
- If you’re deploying to `<username>.github.io` (root repo), set `base: '/'`.

3) Commit & push:
```bash
git init
git add .
git commit -m "init: portfolio site"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
npm ci && npm run build
git push -u origin main
```

4) GitHub will run the **Deploy to GitHub Pages** Action defined at `.github/workflows/deploy.yml`.  
   - After it finishes, go to **Settings → Pages**. The site URL should appear automatically (something like `https://<YOUR_USERNAME>.github.io/<REPO_NAME>/`).

## Customise
- Replace email, social links, and add your resume URL in the footer (`src/App.tsx`).
- Add more journalism pieces to the `ARTICLES` array.
- Fill in real metrics in the marketing case cards.
- Replace gallery placeholders with real links or file paths.

## Notes
- Using Tailwind via CDN keeps the setup simple. For larger sites, consider installing Tailwind via PostCSS and purging unused classes for smaller bundles.
