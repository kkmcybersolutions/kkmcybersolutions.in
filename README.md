# KKM Cyber Solutions - Website

Static site (HTML, CSS, JavaScript). No backend, database, build step or Node.js.
Domain: https://kkmcybersolutions.in

## Run on your computer
Double-click `index.html`, or for an accurate preview (needed for 404.html) run
`python -m http.server 8000` in this folder and open http://localhost:8000

## Editing guide
| To change | Edit |
|---|---|
| Email, location, social links, menu | `config.js` |
| Services, products, status, projects, courses, divisions | `config.js` |
| Colours, fonts, spacing | `:root` block at the top of `style.css` |
| Page headings and paragraphs | the page's `.html` file (sections are commented) |
| Logo | replace `logo.webp` (and `logo.png`), plus the files in `` |
| Product logos | replace `product-*.svg` |
| Project screenshot | add `name-800.webp` (800x500) and `name-400.webp` (400x250) to ``, set `image:'name'` |
| Social preview image | `og-image.png` (1200x630, PNG for social app support) |

Header and footer are built once in `main.js`, so every page stays consistent.
The email address also appears as fallback text in `contact.html`, the three legal pages,
and the home page structured data: search and replace across the folder if it changes.

## Deploy on GitHub Pages
All files sit in one folder: there are no subfolders. In the browser: Add file > Upload files, select every file, then Commit.

1. Create a public repository, e.g. `kkm-website`.
2. Upload the **contents** of this folder (not the folder itself) so `index.html` is at the top level.
   With Git:

       git init
       git add .
       git commit -m "Website"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/kkm-website.git
       git push -u origin main

3. Repository Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.

## Connect kkmcybersolutions.in
1. Recommended first: verify the domain in your GitHub account (Settings > Pages > Add a domain).
2. In the repository: Settings > Pages > Custom domain: `kkmcybersolutions.in` > Save.
3. At your domain registrar's DNS panel add:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | YOUR-USERNAME.github.io |

Remove any old parking A records. Do not use wildcard (`*`) records.
DNS changes can take up to 24 hours or more.

## Enable HTTPS
When the DNS check in Settings > Pages succeeds, tick **Enforce HTTPS**.
The option can take up to 24 hours to appear. If it stays unavailable, remove the
custom domain, save, and add it again.

## Connecting a form service (optional)
The contact form currently uses `mailto:`. To receive submissions directly:
1. Sign up with a static form service (e.g. Formspree) and copy your form endpoint. Check its free-tier limits.
2. In `contact.html` set `action="YOUR-ENDPOINT"`, `method="post"`, and remove `enctype`.
3. In `main.js` remove the `form.addEventListener('submit', ...)` block.
4. In the Content-Security-Policy tag of `contact.html`, add `form-action 'self' YOUR-SERVICE-ORIGIN`.
5. Update the notice text and the Privacy Policy. Add the service's spam protection.

## Before going live
- [ ] Confirm each product's status and platforms in `config.js`
- [ ] Confirm the project stages are accurate
- [ ] Add social media URLs
- [ ] Replace placeholder logos and illustrations
- [ ] Have the Privacy Policy, Terms and Disclaimer reviewed by a legal professional
- [ ] Submit `sitemap.xml` in Google Search Console
