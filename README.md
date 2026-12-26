# Mridul weds Manya
## Publish on GitHub Pages
1. Create a repository with a `main` branch.
2. Upload everything inside this folder, including the hidden `.github` folder (GitHub Desktop or `git push` keeps it).
3. In Settings → Pages, set Source to **GitHub Actions**.
4. Run the Deploy workflow from the Actions tab, or push again.

Run locally: `npm install`, then `npm run dev`.

## Add your files to `public/images`
- `ganesh.webp`: Ganesha artwork (ॐ shows until added)
- `couple1.webp`, `couple2.webp`, `couple3.webp`: couple photos

For a WhatsApp preview image, add to `index.html`, with your real site address:
`<meta property="og:image" content="https://USER.github.io/REPO/images/wedding.webp">`

Calendar end times are assumed (2 hours; wedding 12 hours). Please confirm.
