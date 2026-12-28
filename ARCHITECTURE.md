# Architecture

Static files only. `.github/workflows/pages.yml` tests `main`, copies the Bible data from `public/` into `www/` and publishes `www/` to GitHub Pages. `mobile/` is packaged with Capacitor by `build-mobile.yml`.

The one outside service that receives visitor data is Formspree (message form). Journal and preferences stay in the browser.

The former AI chat, accounts, cloud sync and payment backend were removed in December 2026; they remain in the Git history.
