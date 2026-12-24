# RAV4 For Sale — web app

Static, single-page "for sale" app for the 2018 Toyota RAV4 EX 2.5L.
No build step — one `index.html` + `photos/`.

## Files
- `index.html` — the whole app (hero, facts, photo gallery with lightbox, description,
  highlights, WhatsApp/call buttons, "Post it yourself" ad-text box with copy buttons).
- `photos/` — 7 photos (1600×1200, ~1.1 MB total).

## Edit content
All text lives in `index.html`:
- Title / price / subtitle — search for `<h1>` and `class="price"`.
- Highlights list — search for `class="checks"`.
- Ad text + title + WhatsApp number/message — the `<script>` block at the bottom
  (`AD_TITLE`, `AD_BODY`, `WA_NUMBER`, `WA_TEXT`).

## Hosting (GitHub Pages)
Public URL: https://munishmarya.github.io/rav4-sale/

To republish after edits:
```
cd /mnt/g/My\ Drive/Claude/Projects/Personal/rav4-sale
git add -A && git commit -m "update" && git push
```
(Pages serves from `main` branch root.)

## Local preview
```
cd "G:/My Drive/Claude/Projects/Personal/rav4-sale"
python -m http.server 8765
# open http://127.0.0.1:8765/
```

When served from a real domain, the "Copy ad text" button inserts that page's URL as the
gallery link automatically. On localhost/file preview it falls back to `PUBLIC_URL`.

## When the car is sold
Replace the price block with "SOLD" or delete the GitHub Pages deployment / take the page down.
