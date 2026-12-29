# ExchangeOpsLab Project Status

Last updated: 29 December 2026

## Confirmed live

- Production website: https://exchangeopslab.com
- Astro 5 website deployed through Cloudflare Pages from GitHub (`exchangeopslab/exchangeopslab-site`).
- Redesigned enterprise IT visual identity, responsive mobile navigation drawer, PowerShell terminal preview, filterable Technical Guides index, and updated PowerShell Gallery (commit `a81432e`).
- Existing homepage, Technical Guides, PowerShell Gallery, services, contact and policy pages remain live with all URLs preserved.
- Exchange Server Subscription Edition CU1 article is live:
  - Route: `/blog/exchange-server-se-cu1-upgrade-guide/`
  - Article updated with SEO-focused headings, quick summary, table of contents, FAQ, PowerShell commands, and `TechArticle` + `FAQPage` JSON-LD.
  - Astro production build completed successfully.
  - Cloudflare Pages deployment completed successfully.
- Technical Guides index updated with the Exchange SE CU1 article, category pills, instant topic filtering, and `CollectionPage` + `ItemList` JSON-LD.
- Homepage Latest Guidance section updated with the Exchange SE CU1 article, full-width library banner, and `ProfessionalService` + `OfferCatalog` JSON-LD.
- Homepage guide count updated from twelve to thirteen.
- SVG favicon (`public/favicon.svg`) and branded 1200×630 Open Graph preview image (`public/og-image.png`) deployed.
- Astro sitemap (`sitemap-index.xml` / `sitemap-0.xml`) generated during production build with priorities, `changefreq`, and `trailingSlash: 'always'` — includes all 23 routes.
- Sitewide `Organization`, `WebSite`, and automatic `BreadcrumbList` JSON-LD plus `TechArticle` / `ProfilePage` / `ContactPage` schemas and complete meta descriptions on all 23 routes.

## Created but not uploaded

- Exchange Sizing Assistant.
- CVE-2026-105519 IIS security update article.

## Uploaded but not tested

- None currently recorded.

## Planned

1. Use Google Search Console URL Inspection for the CU1 article and updated pages and request indexing.
2. Submit/re-submit `https://exchangeopslab.com/sitemap-index.xml` in Google Search Console.
3. Review and publish the CVE-2026-105519 IIS security update article.
4. Review the Exchange Sizing Assistant package against the current repository.
5. Upload and test all sizing routes and downloads.
6. Add the Sizing Assistant homepage card only after a successful production deployment and route validation.
7. Continue the ExchangeOpsLab article roadmap and PowerShell command library.

## Deployment log

| Date | Change | Astro build | Cloudflare deployment | Production validation |
|---|---|---|---|---|
| 14 Dec 2026 | Exchange SE CU1 article published | Successful | Successful | Article route confirmed working |
| 14 Dec 2026 | Added CU1 article to Technical Guides index | Successful deployment reported | Successful deployment reported | Verify card and link |
| 14 Dec 2026 | Added CU1 article to homepage | Successful deployment reported | Successful deployment reported | Verify card and link |
| 29 Dec 2026 | Enterprise UI redesign, mobile nav, favicon, PowerShell copy fix (`a81432e`) | Successful (23 pages) | Successful | Desktop & mobile verified |
| 29 Dec 2026 | Technical SEO pass (`og-image.png`, JSON-LD schemas, meta descriptions, sitemap priorities) | Successful (23 pages) | Pending push | Pending live check |

## Change-control rules

Before making website changes:

1. Search previous Copilot conversations for ExchangeOpsLab context.
2. Check the live website.
3. Review the latest repository file or request the current file.
4. Do not overwrite current files using older generated versions.
5. Preserve existing indexed URLs.
6. Test the Astro build before treating deployment files as production-ready.
7. Track work using these status categories:
   - Confirmed live
   - Created but not uploaded
   - Uploaded but not tested
   - Planned
8. Update this file after every successful production deployment.
