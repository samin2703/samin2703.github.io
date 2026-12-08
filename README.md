# Samin Sadique Aurin

Personal academic portfolio for AI, robotics, computer vision, and human–robot interaction.

## Preview locally

Open `index.html` directly, or serve this directory:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Publish on GitHub Pages

1. Create or open the repository `samin2703.github.io` under the `samin2703` account.
2. Upload `index.html`, `README.md`, `.gitignore`, `.nojekyll`, and the entire `assets` directory. Keep `index.html` at the repository root. Exclude `.preview`, which contains local verification artifacts and is already ignored by Git.
3. In **Settings → Pages**, select **Deploy from a branch**, then choose **main** and **/ (root)** and save. If you use another default branch, choose that branch.
4. When deployment finishes, visit `https://samin2703.github.io/`.

This site uses plain HTML, CSS, and JavaScript. There is no installation or build step. `.nojekyll` serves the files without Jekyll processing.

See [GitHub's Pages setup documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [publishing source settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Update content

- `index.html`: biography, education, experience, projects, and photos.
- `assets/styles.css`: appearance and responsive layout.
- `assets/main.js`: section navigation, shared links, and browser history.
- `assets/Samin_CV.pdf`: downloadable CV; preserve this filename and capitalization when replacing it.
- `assets/profile.jpg`: portrait and social sharing image.
- `assets/hobby1.webp` and `assets/hobby2.webp`: optimized travel photos. Original JPGs provide fallbacks.

The Home, Research, and Beyond Lab sections support direct links using `#home`, `#research`, and `#beyond`. All sections remain available when JavaScript is disabled and in print.

Google Fonts is optional; the stylesheet includes local system font fallbacks. The layout and navigation do not require a third-party CDN.

If publishing under another address, update the canonical URL and Open Graph URLs in `index.html`.

Keep the manuscript review status and any project marked “Present” current. The CV currently lists an older Vercel portfolio address; update the source CV if GitHub Pages becomes your primary website.
