# Linux UBON OS Pro 1.1 (Southern Isaan) — Official Promotional Website

Static promotional landing page for **Linux UBON OS Pro 1.1 (`Southern Isaan`)**, designed for instant deployment on **GitHub Pages** and local preview.

## Quick Local Preview
Open `index.html` directly in your browser, or start a local static web server inside `UBON-OS/website/`:

```powershell
python -m http.server 8080 --directory UBON-OS/website
```

Then open `http://localhost:8080`.

## Automatic Deployment on GitHub Pages
1. Push the `UBON-OS/` repository to GitHub (branch `main`).
   - Note: If you upload the `UBON-OS/` folder as the root of a GitHub repository, `.github/workflows/deploy-website.yml` automatically detects `website/`.
   - If you push the parent folder containing `UBON-OS/`, copy `UBON-OS/.github/workflows/deploy-website.yml` into the repository root `.github/workflows/` so GitHub Actions detects it.
2. Open your repository on GitHub -> **Settings** -> **Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.
4. Wait ~30 seconds (or trigger **Deploy UBON OS Website (GitHub Pages)** manually in the **Actions** tab). Your live site URL will appear in **Settings -> Pages** (`https://<username>.github.io/<repo>/`).

## Harmony With OTA APT Repository
`packages/build-apt-repo.sh` automatically copies `website/` into the generated APT repository root and writes the APT setup page to `ota.html` so publishing OTA updates never overwrites the promotional landing page (`index.html`).

## Hosting Large `.iso` Files (> 2 GB) on GitHub
- Do **not** `git push` the `.iso` file into a Git repository (GitHub blocks files > 100 MB inside Git commits).
- Upload release `.iso` + `SHA256SUMS` to **GitHub Releases** (supports files up to **2 GiB** per asset).
- If your `.iso` exceeds 2 GiB (e.g. `Enterprise` 2.7 GB), split with `split -b 1800M` for GitHub Releases OR upload the single `.iso` to **SourceForge / Internet Archive / Google Drive** and link it cleanly inside your GitHub Release description.

