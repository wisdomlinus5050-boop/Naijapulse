# NaijaPulse
Responsive Nigerian news website built with Eleventy and Decap CMS.

## Netlify deployment
1. Upload the COMPLETE contents of this project folder to your GitHub repository, preserving folders.
2. Netlify → Add new site → Import an existing project → select the repository.
3. Build command: `npm run build`
4. Publish directory: `_site`
5. Deploy.

## CMS setup
The `/admin/` CMS requires Netlify Identity and Git Gateway (if available for your Netlify account). Enable both, invite your own email, accept the invite, then visit `/admin/`. Never put private access tokens in browser code.

## Before launch
Replace `YOUR-SITE.netlify.app` in `src/_data/site.json` and `src/robots.txt` with the real Netlify address. Replace the placeholder email. Sample posts are examples only; publish original, verified articles and use licensed images. AdSense code is intentionally not active. Apply after the site has substantial original content and all required pages. Add only the exact `ads.txt` seller line Google gives you after approval.
