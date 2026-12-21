# MEDDOGS // WINTER DROP 2026

A standalone, static WarDogs CM Christmas dispatch experience. It uses HTML, CSS and vanilla JavaScript; there is no backend, account system, database, build step or external runtime dependency.

## Artwork to supply

The site intentionally does not generate or substitute faction artwork. Add the final original files at these paths:

| Path | Used for |
| --- | --- |
| `assets/images/wardogs-emblem.png` | Header, briefing and closing emblem |
| `assets/images/background.png` | Arrival scene |
| `assets/images/christmas-card.png` | Crate 01 preview and download |
| `assets/images/forum-signature.png` | Crate 02 preview and download |
| `assets/images/phone-wallpaper-emblem.png` | Crate 03 preview and phone wallpaper option 1 — emblem artwork |
| `assets/images/phone-wallpaper-winter-camp.png` | Phone wallpaper option 2 — winter-camp artwork |
| `assets/images/desktop-wallpaper.png` | Crate 04 preview and desktop wallpaper download |
| `assets/images/meddogs-2026-banner.png` | Final scene backdrop |

Asset references are centralized in the artwork configuration at the top of `js/main.js`; change paths there if filenames change. Missing artwork is identified on the page, and unavailable crate artwork disables its download. The download links point to the original files without resizing or conversion.

The currently attached reference images were not available as files in the project workspace. Copy the approved originals into the paths above before publishing; the included artwork placeholders are deliberate.

## Preview locally

Open `index.html` directly in a modern browser, or serve this directory with any static file server. No compilation or installation is required.

## Maintain in Visual Studio Code

Clone the repository, then open its folder in VS Code:

```sh
git clone https://github.com/koifishcode/meddogs-winter-drop-2026.git
cd meddogs-winter-drop-2026
code .
```

If the `code` command is not available, use **File → Open Folder** in VS Code and select `meddogs-winter-drop-2026`. Use the **Source Control** panel to review, commit, and push later changes.

## Deploy to GitHub Pages

1. Push the contents of this directory to the repository's default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and `/ (root)`, then save.
4. Each push to the selected branch triggers a Pages build. Check the **Actions** tab or Pages settings for deployment status, then open `https://koifishcode.github.io/meddogs-winter-drop-2026/`. Relative paths work for both user/organization sites and project sites.

The `.nojekyll` file disables Jekyll processing. No secrets, environment variables, API keys, or server configuration are needed.
