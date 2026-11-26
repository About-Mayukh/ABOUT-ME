# Deploying to GitHub Pages

This project (`https://github.com/About-Mayukh/ABOUT-ME.git`) builds into a static `dist/` bundle with Vite and can be hosted on **GitHub Pages** or any static host.

---

## 1. Configure Base Path (`VITE_BASE`)

In `vite.config.js`:
```js
base: process.env.VITE_BASE || '/'
```
- **Root / custom domain or `About-Mayukh.github.io` user site**: Leave `VITE_BASE` unset (`/`).
- **Project repository site (`https://About-Mayukh.github.io/ABOUT-ME/`)**: Build with `VITE_BASE=/ABOUT-ME/` and ensure asset paths resolve against `import.meta.env.BASE_URL` if serving from a subpath.

---

## 2. Local Build Check

```bash
npm install
npm run build
npm run preview
```

---

## 3. Deploying via GitHub Actions

1. Push the `main` branch to `https://github.com/About-Mayukh/ABOUT-ME.git`.
2. In the GitHub repository, open **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Ensure your workflow runs `npm ci` and `npm run build`, then uploads `dist` with `actions/upload-pages-artifact` and deploys via `actions/deploy-pages`.
5. No database keys or external API secrets are required—all imagery, 3D stars, and `public/audio/space-theme.mp3` are bundled/served statically.
