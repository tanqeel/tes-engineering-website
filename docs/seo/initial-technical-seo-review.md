# TES Engineering — Initial Technical SEO Review

**Review date:** 24 August 2026  
**Live site:** [tesengineeri-nnc99nmy.manus.space](https://tesengineeri-nnc99nmy.manus.space/)  
**Review type:** Technical crawlability and public-page architecture review

## Executive Summary

**TES now has a workable technical foundation for search discovery, but no performance dataset is available to judge whether the site currently earns organic traffic, rankings, links, or field performance.** The review verified a crawl-permitting robots response, a dynamically generated XML sitemap, crawler-visible semantic HTML, page-specific titles, descriptions, canonical tags, and index/noindex handling for valid and unavailable public routes. The sitemap inventory now contains 26 public URLs: the Home page, seven other static public information pages, the services index, twelve service-detail pages, the projects index, and five published project-detail pages. The primary implementation issue found was incomplete static-page sitemap coverage and an internal deployment host appearing in the public sitemap directive; both are corrected in this release. The public structure is concise and internally navigable, with service and project lists exposed in crawler-facing markup. No Google Search Console, analytics, keyword, backlink, Core Web Vitals, or full third-party crawl export was supplied, so no traffic trend, country, branded/non-branded, authority, performance, or ranking claims are made. The next evidence-led step is to connect Search Console and collect a baseline before prioritizing content expansion or link work.

## Organic Traffic Trend

No Google Search Console, Google Analytics, Similarweb, Ahrefs, Semrush, or equivalent traffic export was available. Consequently, this review cannot establish a six-month organic trend, top countries, device split, or landing-page contribution. A traffic chart was not produced because there is no source data to normalize.

## Page Type Analysis

No organic landing-page dataset was available. The public architecture exposes three meaningful page types for later measurement: the Home page, service pages, and controlled project case-study pages. Search Console landing-page and query exports are needed to determine which of these page types, if any, currently attracts organic discovery.

## Branded vs Non-Branded Search Terms

No query or keyword dataset was supplied. The branded versus non-branded balance, commercial-intent coverage, and keyword concentration therefore remain unmeasured. Search Console query data is the appropriate primary source for this assessment.

## Keyword Portfolio

No ranking or keyword data was supplied, so no keyword portfolio, priority list, or keyword-share chart is presented. The site already has distinct indexable service URLs that can be measured individually once query impressions and clicks are available.

## SEO Content Analysis

No click or keyword data was supplied. The live public content currently groups around engineering services and selected project evidence; however, this audit does not claim those groups rank or attract search demand. A later review should use Search Console data to determine whether service pages earn non-branded impressions and whether project pages contribute discovery or only support conversion.

## Site Architecture

**Verdict: the public route structure is compact and crawlable after this release, with one authoritative sitemap serving the static and published dynamic URL inventory.** The sitemap contains 26 public URLs: 9 static routes, 12 service details, and 5 published project details. The server generates service and project URLs from the same published data sources used by public rendering, reducing the risk of a hand-maintained sitemap going stale. Crawl-depth and orphan-page measurements were not available because no full crawl export or internal-link inventory was supplied.

The crawler-facing page shell exposes primary navigation and links to all published services; the Home page also exposes selected project links. This supports route discovery without JavaScript execution. Breadcrumbs are not present in the crawler fallback, so they are not claimed as an existing internal-linking signal. Add them only after Search Console shows that service or project discovery needs stronger hierarchy cues.

## Backlink Analysis

**Headline:** Backlink strength cannot be assessed because no referring-domain or backlink export was provided.

**Domain Quality:** Data not provided; no judgment is made about linking-domain quality or spam risk.

**Anchor Text Analysis:** Data not provided; branded and non-branded anchor distribution is unknown.

**Distribution of Backlinks:** Data not provided; it is unknown whether authority points to the homepage, service pages, or project pages.

**Verdict:** Obtain a reputable backlink export before making link-building or disavow decisions.

## Technical SEO

| Finding | Evidence | Why it matters | Action |
|---|---|---|---|
| Public crawling is allowed | `robots.txt` returns `Allow: /` and blocks private API, storage, and internal paths | Search engines can request public routes while sensitive infrastructure remains out of the crawl surface | Keep these directives unless a new private public-facing area is introduced. |
| Sitemap coverage is now complete for public route classes | The generated XML sitemap contains 26 URLs: 9 static public routes, 12 service details, and 5 published project details | Search engines receive one discoverable inventory of the public site rather than a partial list | Keep new public routes in the server-side route inventory and published dynamic sources. |
| Canonical origin is protected from an internal runtime host | The prior permanent `robots.txt` pointed its sitemap directive to an internal `*.run.app` host; the revised origin logic uses the permanent TES origin when a runtime host is received | Canonicals and sitemap locators must name the intended public host to avoid indexing duplicates under an internal deployment address | Verify the permanent response after publication; replace the fallback with an approved custom domain if one is connected later. |
| Crawler-visible HTML is available | A Googlebot request returned a page-specific title and semantic `<h1>` content for Home; local verification returned the same behaviour for the Services index | Crawlers and link-preview bots can see meaningful content without waiting for client-side rendering | Retain crawler pre-render coverage for all public routes and add a regression check when routes are introduced. |
| Unavailable public records return explicit noindex content | Local Googlebot verification of an unknown project returned an explicit `noindex,follow` page; the managed host converted application-level 404s into a maintenance 503 response, so the final implementation uses a crawler-available 200 with meta and `X-Robots-Tag` protection | It keeps unavailable records out of the index without allowing the hosting platform to substitute a maintenance page | Preserve noindex meta and header directives for unavailable service and project slugs. |
| Metadata aligns on the Services index | `/services` now has its own title, description, canonical path, and indexable client metadata | It prevents the service hub from inheriting generic Home metadata after client navigation | Keep server and client metadata registries aligned when public pages change. |
| Page-experience data is unavailable | No Lighthouse, PageSpeed Insights, CrUX, or Core Web Vitals data was supplied | This review cannot diagnose LCP, INP, CLS, mobile performance, or real-user experience | Establish a Lighthouse/CrUX baseline before declaring page-speed priorities. |

## Core Web Vitals and Page Experience

No field or lab performance dataset was available. The production build completed successfully, but build success is not a Core Web Vitals measurement. Use Search Console’s Core Web Vitals report and PageSpeed Insights or Lighthouse for representative mobile and desktop URLs before making performance claims.

## Final Prioritization

1. **Problem:** Search performance, queries, and landing-page contribution are unknown. **Fix:** Connect Google Search Console and review 28 days of query, page, country, device, coverage, and Core Web Vitals data.
2. **Problem:** The permanent deployed crawl files need final post-release confirmation. **Fix:** Recheck the live `robots.txt`, `sitemap.xml`, canonical tags, crawler HTML, and unavailable-slug noindex response immediately after publication.
3. **Problem:** Backlink quality and authority distribution are unmeasured. **Fix:** Provide an Ahrefs, Semrush, or equivalent backlink export before taking any authority-building or cleanup action.
4. **Problem:** Page-speed priorities are not evidence-based. **Fix:** Collect PageSpeed Insights or Lighthouse mobile and desktop reports for Home, a service detail, and a project detail.

## References

1. [TES robots response](https://tesengineeri-nnc99nmy.manus.space/robots.txt) — inspected 24 August 2026 before the canonical-host correction.
2. [TES XML sitemap](https://tesengineeri-nnc99nmy.manus.space/sitemap.xml) — inspected 24 August 2026 before the expanded static-route coverage.
3. TES local crawler verification, 24 August 2026 — verified 26 sitemap URLs, crawler-visible Services metadata, and explicit noindex handling for an unavailable project route.
4. TES automated validation, 24 August 2026 — 46 test files and 98 tests passed; type check and production build passed; lint completed with 11 pre-existing Fast Refresh warnings and no errors.
