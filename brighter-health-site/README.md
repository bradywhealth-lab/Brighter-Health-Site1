
# Brighter Health Solutions — Website

## Deploy (Netlify)
1. Create a new Git repo and push this folder.
2. In Netlify, **New site from Git** → pick repo.
3. Build settings: No build command needed (static). Publish directory: `.`
4. Enable **Forms** and **Functions** (auto-detected).
5. In **Forms** → Select `quote` form → Notifications → **Email** to:
   - bradyw.health@gmail.com
   - brighterhealthsolutions@gmail.com
6. (Optional) Enable Netlify Analytics for page & event insights.

## Update links
Replace `https://example.com` in `index.html` head with your live domain once assigned.

## Local dev
You can serve locally with any static server, eg:
```bash
npx serve .
```


## GitHub Automation
- CI runs on pushes/PRs: Prettier, Lighthouse, and broken-link checks.
- Weekly Lighthouse audit via schedule.
- Tag `vX.Y.Z` to publish a ZIP build artifact in Actions.
- Dependabot keeps GitHub Actions up to date.

