# DWH Platform UI

The DWH Platform UI is Kuchta Forge’s developer portal for infrastructure managed through Git and delivered by GitHub Actions. The Overview links to Building Blocks, Approvals, Security, and Documentation. The Deployment page lets you select target environments and preview the deployment plan workflow payload.

## Repository structure

- `index.html` contains the portal shell, Overview, and Deployment page.
- `assets/` contains the logo, icons, and country flags.
- `css/` contains the theme, responsive layout, and component styles.
- `js/` contains navigation configuration, hash routing, environment selection, and payload preview logic.

## Local development

Run from the repository root.

```bash
python3 -m http.server 8080
```

Open [the local portal](http://localhost:8080/).

## GitHub Pages

Publish from `main` and `/(root)` using **Deploy from a branch** in the repository’s Pages settings. The `.nojekyll` marker serves the static application directly. Relative asset paths and hash routes work under the [GitHub Pages project URL](https://kuchta-forge.github.io/dwh-ui/).

## Preview mode

**Generate plan** shows the proposed workflow inputs for `main`, with one boolean per environment. The payload can be copied locally. Git remains the source of truth, and GitHub Actions executes workflows independently of the portal. The portal runs without authentication or API calls. Keep credentials and confidential infrastructure configuration out of the public site.
