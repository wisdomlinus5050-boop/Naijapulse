# NaijaPulse

Custom HTML/CSS/JS news website, built into static pages with Eleventy and managed through Decap CMS.

## Run locally
Install Node.js 20+, then run:
```bash
npm install
npm run start
```
Build production files with `npm run build`; output is `_site/`.

## Deploy to Netlify
1. Create a GitHub repository and upload this project (not `node_modules` or `_site`).
2. In Netlify choose Add new site → Import an existing project and connect the repository.
3. Build command: `npm run build`; publish directory: `_site`.
4. Deploy. Netlify supplies a free `*.netlify.app` address.
5. Replace `YOUR-SITE-NAME` in `src/_data/site.json`, `src/admin/config.yml` and `src/robots.txt` with the actual site name, then commit and push.
6. Replace `hello@YOUR-DOMAIN.com` placeholders in the contact and privacy pages with a working email address.

## Enable Decap CMS
The `/admin/` editor uses Netlify Identity and Git Gateway. In your Netlify site settings, enable Identity (if available), set registration to Invite only, enable Git Gateway, invite your own email, accept the invite, then visit `/admin/`. Publishing an article commits Markdown to `src/posts/` and triggers a rebuild. If Netlify's current interface no longer offers Identity/Git Gateway, consult current Netlify/Decap documentation for a supported Git authentication provider; never put access tokens in browser code.

## SEO
The project includes page titles/descriptions, canonical URLs, Open Graph tags, NewsArticle structured data, `robots.txt`, `sitemap.xml` and a generated search index. After deploying, add the site to Google Search Console and submit `/sitemap.xml`. A sitemap does not guarantee indexing or ranking.

## AdSense
Ad code is deliberately inactive. First publish a substantial collection of original, useful, accurate articles; test the website and legal pages; then apply at https://adsense.google.com/start/. If approved, follow Google's exact instructions to add your publisher script and ad-unit snippets. Put the exact seller declaration Google provides in `src/ads.txt`. Do not click your own ads, buy traffic or encourage clicks. Approval and earnings are not guaranteed.

## Before launch
- Replace all placeholder URLs and email addresses.
- Review the privacy policy against your actual analytics, advertising, cookies, consent tools and applicable law.
- Use only original/licensed images and verify facts, names, scores and quotations.
- Sample posts are starter examples, not a substitute for original reporting.
