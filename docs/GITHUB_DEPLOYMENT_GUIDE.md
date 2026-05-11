# GitHub Deployment Guide

## Option A — Publish the lightweight portfolio version

Use this version if you want a clean GitHub repository that can be uploaded easily and displayed online with GitHub Pages.

```bash
cd drone-cfd-simulation-ansys-cfx-GitHub-ready-LIGHT
git init
git add .
git commit -m "Initial commit: ANSYS CFX drone CFD portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/drone-cfd-simulation-ansys-cfx.git
git push -u origin main
```

Then enable GitHub Pages:

1. Open your repository on GitHub.
2. Go to **Settings**.
3. Go to **Pages**.
4. Select **GitHub Actions**.
5. Push again or run the workflow manually.

## Option B — Publish the full ANSYS project with Git LFS

Use this if you want to include `.res`, `.bak`, `.trn`, and `.def` files in the repository.

```bash
cd drone-cfd-simulation-ansys-cfx-FULL
git lfs install
git init
git add .gitattributes
git add .
git commit -m "Initial commit: full ANSYS CFX drone CFD simulation"
git branch -M main
git remote add origin https://github.com/USERNAME/drone-cfd-simulation-ansys-cfx.git
git push -u origin main
```

## Best professional method

For engineering portfolios, the best structure is:

- GitHub repository: README, docs, images, website.
- GitHub Pages: online visual presentation.
- GitHub Release or Google Drive: full ANSYS heavy files.

This keeps the repository fast and professional while still giving access to the complete project data.
