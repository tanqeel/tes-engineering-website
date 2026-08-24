# TES Engineering — Free SEO Operations Guide

**Purpose.** This guide maintains the TES search foundation without paid SEO software or recurring background automation. It uses the live `robots.txt`, generated sitemap, free search-engine webmaster tools, and an on-demand evidence review.

## What Is Already Implemented

The public TES site provides a crawl-permitting `robots.txt`, a generated XML sitemap, route-specific canonical and metadata tags, crawler-visible HTML for public pages, and structured data describing the organization, website, and individual public pages. The sitemap is at [https://tesengineeri-nnc99nmy.manus.space/sitemap.xml](https://tesengineeri-nnc99nmy.manus.space/sitemap.xml) and is referenced by `robots.txt`.

| Asset | Permanent URL | Use |
|---|---|---|
| Robots directives | [robots.txt](https://tesengineeri-nnc99nmy.manus.space/robots.txt) | Confirms crawling is allowed and points search engines to the sitemap. |
| XML sitemap | [sitemap.xml](https://tesengineeri-nnc99nmy.manus.space/sitemap.xml) | Supplies all public static, service, and published-project URLs. |
| Technical review | `docs/seo/initial-technical-seo-review.md` | Records the baseline and its data limitations. |

## Free Setup Steps

### 1. Google Search Console

Open [Google Search Console](https://search.google.com/search-console/about) with the Google account that should own TES. Add the exact permanent site URL as a URL-prefix property: `https://tesengineeri-nnc99nmy.manus.space/`. Use the verification method offered in the interface. If an HTML file or DNS record is required, send the verification value to the site maintainer before attempting any change.

After verification, open **Sitemaps** and submit the sitemap URL above. Google states that sitemap submission is a discovery hint rather than a guarantee, while the Sitemaps report records access and processing errors. [1]

### 2. Bing Webmaster Tools

Open [Bing Webmaster Tools](https://www.bing.com/webmasters), add the same permanent TES URL, and complete the ownership verification flow. Add the sitemap in the **Sitemaps** area. Bing documents that the account and verification flow are free and that verified sites receive automated SEO reports. [2]

### 3. Keep One Permanent Address

Do not submit a temporary preview address. If TES later receives a custom domain, update the public canonical origin and resubmit the sitemap under the custom-domain property before treating that domain as the public search address.

## Free Manual Monitoring Routine

Use this routine **only when requested**; it does not create a schedule or background process.

| Checkpoint | Free source | What to inspect | Evidence to retain |
|---|---|---|---|
| Indexability | Google Search Console URL Inspection | Home, one service, one project, and any newly published URL | Screenshot or exported inspection status. |
| Sitemap health | Google Search Console and Bing Webmaster Tools | Submitted status, discovered URLs, processing errors | Sitemap status and affected URL list. |
| Search performance | Google Search Console Performance report | Clicks, impressions, CTR, position; then query, page, country, and device views | Export for the selected date range. |
| Technical changes | Live `robots.txt`, `sitemap.xml`, and crawler HTML | URL count, canonical domain, noindex rules, public route availability | Command output or a dated audit note. |
| Page experience | Search Console Core Web Vitals and PageSpeed Insights | Mobile and desktop URLs for Home, a service detail, and a project detail | Report links or exports. |

Google’s Performance report provides clicks, impressions, CTR, average position, and query/page/country/device dimensions, which are the minimum evidence needed before making performance claims. [3]

## Evidence-First Optimization Rules

Only make changes that connect to evidence. For example, revise a title or on-page copy when a Search Console export shows impressions for a relevant query but a weak click-through rate; strengthen an internal link when a page is indexed but receives little discovery; and investigate a URL only when Search Console or Bing reports a coverage, sitemap, or crawl issue. Do not claim ranking, traffic, backlink, or Core Web Vitals success without an exported report.

## When to Request a New TES SEO Review

Request an on-demand review after any meaningful site change, after new services or project pages are published, or once at least 28 days of Search Console data is available. Provide the exported **Queries**, **Pages**, **Countries**, **Devices**, **Indexing**, and **Core Web Vitals** views so the next review can prioritize real performance evidence rather than assumptions.

## References

[1] [Google Search Central — Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

[2] [Bing Webmaster Tools — Getting started checklist](https://www.bing.com/webmasters/help/getting-started-checklist-66a806de)

[3] [Google Search Console — Performance report overview](https://support.google.com/webmasters/answer/7576553?hl=en)
