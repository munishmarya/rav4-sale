# RAV4 For Sale — web app

Static, single-page "for sale" app for the 2018 Toyota RAV4 EX 2.5L.
No build step — `index.html` + `app.js` + `photos/`.

## Files
- `index.html` — the page (hero, facts, photo gallery with lightbox, description,
  highlights, WhatsApp/call buttons, "Post it yourself" ad-text box with copy buttons).
- `app.js` — gallery/lightbox, share, copy buttons, ad-text builder (external file because
  the server's CSP only allows same-origin scripts).
- `photos/` — 7 photos (1600×1200, ~1.1 MB total).

## Live URLs (same files, two hosts)
- Primary (own server, reachable in UAE): https://ledgermmarya.duckdns.org/concept-rav4/
  — files live at `/var/www/ledger-client/concept-rav4/` on the Oracle VM. The `concept-`
  prefix is deliberate: the ledger PWA service worker denylists `^/concept-` navigations,
  so it does not intercept this page.
- Backup (GitHub Pages): https://munishmarya.github.io/rav4-sale/
  — repo `munishmarya/rav4-sale`. Note: GitHub Pages IPs were unreachable from Munish's
  network on 2026-12-24, so use the own-server URL as the main link.

## Edit content
All text lives in `index.html`:
- Title / price / subtitle — search for `<h1>` and `class="price"`.
- Highlights list — search for `class="checks"`.
Ad text + title + WhatsApp number/message are in `app.js` (`AD_TITLE`, `AD_BODY`,
`WA_NUMBER`, `WA_TEXT`).

When served from a real domain, the "Copy ad text" button inserts that page's URL as the
gallery link automatically. On localhost/file preview it falls back to `PUBLIC_URL`.

## Update live copies
1. Own server (from WSL):
   ```
   tar -C "/mnt/c/Users/munis/AppData/Local/Temp/rav4-sale-deploy" -czf - . \
     | ssh -i ~/.ssh/oracle-test ubuntu@ledgermmarya.duckdns.org \
       "sudo mkdir -p /var/www/ledger-client/concept-rav4 && sudo tar -xzf - -C /var/www/ledger-client/concept-rav4 && sudo chown -R www-data:www-data /var/www/ledger-client/concept-rav4"
   ```
   (WSL can't mount G:, so copy this folder to the C: temp path first.)
2. GitHub Pages: `git add -A && git commit -m "update" && git push` in the staged repo copy.

## Local preview
```
cd "G:/My Drive/Claude/Projects/Personal/rav4-sale"
python -m http.server 8765
# open http://127.0.0.1:8765/
```

## When the car is sold
Replace the price block with "SOLD" or remove `/var/www/ledger-client/concept-rav4/` on the VM
(and delete/disable the GitHub repo).
