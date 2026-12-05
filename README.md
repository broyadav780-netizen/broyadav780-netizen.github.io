# Shivank Mishra — Portfolio

A responsive, static portfolio for [Shivank Mishra](https://github.com/broyadav780-netizen), built with plain HTML, CSS, and JavaScript. The selected-work section reads public repositories from the GitHub REST API; no project descriptions, experience, or skills are fabricated.

## Preview locally

Open `index.html` in a browser, or serve the folder with any static file server. The repository cards need an internet connection to load GitHub's public API.

## Publish with GitHub Pages

1. Create a repository named `broyadav780-netizen.github.io` under the `broyadav780-netizen` account (or copy these files into the root of an existing Pages-enabled repository).
2. Push the contents of this folder to the repository's `main` branch.
3. In **Settings → Pages**, select **GitHub Actions** as the build and deployment source if it is not already selected.
4. The included workflow deploys on every push to `main`. The site will be available at `https://broyadav780-netizen.github.io/` after the first successful run.

## Customize

- Update the headline, location, and biography in `index.html` to match your preferred wording.
- Add an email address to the `mailto:` links if you want direct email contact.
- Change the repository username in `script.js` if the GitHub handle changes.
- Add `og:image` metadata and a social preview image when one is available.

## Project files

- `index.html` — semantic page content and metadata
- `styles.css` — responsive visual system, reduced-motion support, and layouts
- `script.js` — accessible GitHub repository loading and error states
- `.github/workflows/pages.yml` — GitHub Pages deployment

