# Doramino

Talent is a gift. Protect it.

The landing page at https://doramino.io. It is a static site on GitHub Pages, built from the source folder. Early-access requests go to a Formspree form, which emails each one to the team.

## Deploying

Pushing a change under source/ to the main branch runs .github/workflows/deploy.yml, which builds the static site and publishes it to doramino.io. The custom domain is set in the repository's Pages settings.

## Run locally

Use Node.js 22.13 or later and npm. From this folder, run the following in a terminal.

    cd source
    npm ci
    npm run build:static
    npm run preview:static

Open the local address printed by the server. The form on a local build posts to the real Formspree form, so a test submission arrives in the team inbox.

## Where to edit

- source/app/page.tsx contains the page, interactive cases and form. The Formspree address is the FORMSPREE constant near the top.
- source/app/visuals.tsx contains the scan graphic, logo and channel icons.
- source/app/globals.css contains responsive styles and animation.
- source/public contains the web assets and font licences.
- source/static/index.html contains the page title, description and social sharing tags.
- source/static/guides/ holds the guide pages (the first is /guides/remove-deepfake-ads-talent-agencies/, added 23 December 2026). Each is plain HTML with its own title and description; source/static/guide.ts and source/app/guide.css give it the site's styles. A new guide needs its own line in source/vite.static.config.ts and in source/public/sitemap.xml, and a link from a page that is already live.
- source/public/robots.txt and source/public/sitemap.xml tell search engines which pages exist.
- source/scripts/build-static.mjs and source/vite.static.config.ts build the static site into source/dist-static.

The example detections and legal notices on the page are fictional.

## What is not used

The source folder was exported as a Cloudflare project, and that version is still there: vite.config.ts, the worker, the early-access endpoint in source/app/api/access and the D1 database migration. The live site does not use any of it. The form posts straight to Formspree.

index.html in this folder is the original offline preview. It is a snapshot, it does not accept signups, and it does not change when the source does.
