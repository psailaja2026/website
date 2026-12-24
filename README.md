# P Sailaja & Associates — Website

Static corporate website for **P Sailaja & Associates, Chartered Accountants** (Kharghar, Navi Mumbai), designed for zero-build hosting on **GitHub Pages**.

## Pages Included
- `index.html` — Home page (hero, firm highlights, 7 service areas, partner spotlight, major industries served)
- `about.html` — About the Firm (established 2016, ethics, core values)
- `team.html` — Leadership & Partner Profiles (CA P. Sailaja & CA Paluri Venkateswara Rao)
- `services.html` — Detailed breakdown of all 7 service verticals
- `clients.html` — Clients in Major Industries (sectors only, per ICAI guidelines)
- `knowledge-bank.html` — Interactive calculators (GST, Income Tax FY 2026–27 New Regime, EMI, HRA, Net Worth) and official portal links
- `contact.html` — Office address, phone, email, inquiry composer (`mailto:`), and Google Maps embed
- `404.html` — Custom GitHub Pages not-found page

## How to Host on GitHub Pages (Free)

### Option A — Upload via GitHub Website (No Git required)
1. Sign in to [GitHub](https://github.com/) and click **New repository**.
2. Name it e.g. `psailaja-associates` (or `yourusername.github.io` for a root URL), set visibility to **Public**, and click **Create repository**.
3. Click **Add file → Upload files**, and drag & drop everything in this folder **except** `Profile-P Sailaja & Associates.pptx`:
   - `index.html`, `about.html`, `team.html`, `services.html`, `clients.html`, `knowledge-bank.html`, `contact.html`, `404.html`, `.nojekyll`, `README.md`
   - `assets/` folder (containing `css/`, `js/`, `images/`)
4. Commit the files.
5. Go to **Settings → Pages**.
6. Under **Build and deployment → Source**, select **Deploy from a branch**.
7. Choose branch `main` and folder `/ (root)`, then click **Save**.
8. After 1–2 minutes, your live website will be available at:
   `https://<your-username>.github.io/psailaja-associates/`

### Option B — Push via Git CLI
```bash
git init
git add .
git commit -m "Initial commit: P Sailaja & Associates website"
git branch -M main
git remote add origin https://github.com/<your-username>/psailaja-associates.git
git push -u origin main
```
*(The included `.gitignore` automatically keeps `Profile-P Sailaja & Associates.pptx` out of the public repository.)*

### Optional — Custom Domain
To connect your own domain (e.g. `www.psailaja.in`):
1. Add your domain under **Settings → Pages → Custom domain** in GitHub.
2. Point your domain registrar's DNS records to GitHub Pages:
   - `CNAME` record for `www` → `<your-username>.github.io`
   - `A` records for `@` (apex domain) → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Enable **Enforce HTTPS**.

## Local Preview
Double-click `index.html` to open it directly in any modern browser.
