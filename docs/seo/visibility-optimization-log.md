# TES Engineering — Visibility Optimization Log

**Date:** 25 August 2026  
**Scope:** Zero-cost, evidence-based on-site visibility optimization  
**Target:** [https://tesengineeri-nnc99nmy.manus.space/](https://tesengineeri-nnc99nmy.manus.space/)

## Baseline Evidence

The permanent sitemap contained **26 public URLs**: 9 static public routes, 12 service-detail routes, and 5 published project-detail routes. A crawler-rendered review found one non-empty title, meta description, H1, and self-canonical URL on every sitemap URL. The same review found no duplicate title or description values and no critical metadata gaps.

| Template group | URLs audited | Title, description, H1, canonical result | Internal crawler-visible links before this pass |
|---|---:|---|---:|
| Home | 1 | Complete and self-canonical | 25 |
| Services index | 1 | Complete and self-canonical | 20 |
| Projects index | 1 | Complete and self-canonical | 14 |
| Static information pages | 6 | Complete and self-canonical | 9 each |
| Service details | 12 | Complete and self-canonical | 9 each from the public shell |
| Project details | 5 | Complete and self-canonical | 9 each |

No Google Search Console, Bing Webmaster Tools, analytics, keyword-rank, backlink, or Core Web Vitals export was available. This record therefore identifies implementation facts and leading indicators only; it does not claim traffic, ranking, indexing, or lead improvements.

## Implemented Improvement

**Issue:** Visible TES service pages already show relevant published project cards, but crawler fallback markup did not expose the same service-to-project relationship. This weakened the direct internal discovery path between the service library and public project evidence.

**Change:** The public crawler renderer now retrieves published projects connected to the requested service from the existing service-to-project mapping and renders a **Relevant public projects** list with descriptive project links. The implementation uses the same published TES records; it does not invent projects, outcomes, reviews, or service relationships.

**Verification:** Local crawler checks confirmed that Structural Steel Detailing, 3D Modeling, Shop Drawing Production, Quantity Takeoff & Estimation, Cost Estimation & Procurement Support, and Fabrication Data & CNC Outputs each exposed five published project links where the corresponding mappings exist. The regression suite covers the generated related-project links and the full application test/build quality gate passed.

## Accessibility and Intent Review

**Accessibility signals:** The priority public templates use visible `header`, `nav`, `main`, and `footer` landmarks. The inspected informative project, service, leadership, and technical-output images provide descriptive `alt` text or an appropriate approved fallback; decorative hero and workflow imagery is marked empty-alt and hidden from assistive technology. This is a source-level accessibility signal review, not a substitute for a full assistive-technology usability study.

**Public search intent:** A zero-cost public SERP sample for “structural steel detailing service,” “steel shop drawings service,” and “3D steel modeling detailing service” primarily returned commercial service-provider pages that describe detailing, 2D/3D model context, shop drawings, fabrication information, and erection outputs. The existing TES service pages address this commercial-research intent with unique service names, scope summaries, deliverables, process information, relevant project context, and a quote path. No keyword-volume, ranking, or competitor-performance claim is made from this directional review.

## Expected Measurement Window

The immediate leading indicators are valid crawlable links and correct rendered output. Search engines may take weeks to recrawl and reassess the new relationships. Once the user verifies the site in Google Search Console and Bing Webmaster Tools, compare 28-day periods for impressions, indexed coverage, service-page clicks, project-page discovery, and query-level CTR before deciding whether further copy or internal-link changes are justified.

## Next Evidence-Backed Opportunities

1. **Search Console baseline:** Verify the site, submit the existing sitemap, then export Queries, Pages, Countries, Devices, Indexing, and Core Web Vitals after 28 days.
2. **Intent refinement:** Use actual service-page query impressions and CTR to decide whether any title, description, introductory copy, or supporting FAQ content needs a targeted revision.
3. **Project discovery:** Compare project-detail impressions and referring service-page clicks after the internal links have been crawled.
4. **Page experience:** Use free Core Web Vitals and PageSpeed Insights results to identify any measured mobile or desktop performance issue before changing assets or JavaScript.

## References

1. [Google Search Console — Performance report overview](https://support.google.com/webmasters/answer/7576553?hl=en)
2. [Google Search Central — Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. [Bing Webmaster Tools — Getting started checklist](https://www.bing.com/webmasters/help/getting-started-checklist-66a806de)
