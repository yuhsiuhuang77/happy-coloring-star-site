# Happy Coloring Star

A responsive, static website where parents can download free coloring-page JPGs to use with Happy Coloring Star videos.

## Project structure

```text
.
├── index.html
├── styles/
│   └── main.css
├── scripts/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── ep001-butterfly-preview.svg
│   │   └── ep002-ladybug-preview.svg
│   └── logo/
│       └── happy-star.svg
└── printables/
    ├── ep001-butterfly.jpg
    └── ep002-ladybug.jpg
```

The downloadable JPG files are not included yet. Add them to `printables/` with the exact filenames above. The included SVG previews can be replaced with final JPG, PNG, WebP, or SVG images; update each image `src` in `index.html` if the filename or extension changes.

## Preview locally

You can open `index.html` directly in a browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add another episode

1. Copy one `.printable-item` block in `index.html`.
2. Change its fixed `id`, episode number, title, preview path, alt text, and JPG path.
3. Add the preview image to `assets/images/`.
4. Add the matching JPG to `printables/`.

For example, use `id="new-subject"` to create the direct URL anchor `#new-subject`.

## Publish with GitHub Pages

### 1. Create a GitHub repository

1. Sign in to GitHub and choose **New repository**.
2. Enter a repository name, such as `happy-coloring-star-site`.
3. Keep it public if you are using GitHub Pages on a free account.
4. Do not add another README, `.gitignore`, or license if this folder already contains the project files.
5. Choose **Create repository**.

### 2. Initialize and push the project

From this project folder, run the commands below. Replace `YOUR-USERNAME` with the GitHub account name:

```bash
git init
git add .
git commit -m "Create Happy Coloring Star website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/happy-coloring-star-site.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Choose **Save**.

GitHub will show the public site URL after deployment. No GitHub Actions, backend, database, or build command is needed.

## Before publishing

- Add the two downloadable JPGs to `printables/`.
- Replace the YouTube button's `href="#"` in `index.html` with the official channel URL.
- Replace the placeholder preview SVGs and mascot if final artwork becomes available.
