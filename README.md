# TES Engineering — surge live site mirror (`surge-live` branch)

This branch holds a **static built-file mirror** of the live staging site
https://topengineeringsolutions.surge.sh, captured on **1 December 2026**.

It is **NOT the original source code**. The original source was not available
locally, so the site was mirrored from what the server sends to a normal
visitor's browser: HTML, CSS, JavaScript, images, fonts and other
client-side files only. Server-side code, if any, cannot be captured this way
and is not included.

- Start page: `_external/topengineeringsolutions.surge.sh/index.html`
- Tech report: `REPORT.md` (palette, fonts, image inventory, what could not be captured)
- Pages captured: 6 (home, privacy, accessibility, plus sitemap/manifest/robots) — 72 assets, 0 failed downloads
- Note: surge.sh serves a platform-default `robots.txt` (`Disallow: /`) on
  subdomains for search indexing; the mirror was made with the owner's
  explicit instruction to archive his own site, so that platform default was
  bypassed for this capture. The site itself is Tanqeel's own staging site
  for his brother's company, TES Engineering.

The `main` branch of this repo still holds the older React/Vite code and was
not touched by this mirror.
