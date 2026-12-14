# ExchangeOpsLab Project Status

Last updated: 14 December 2026

## Confirmed live

- Production website: https://exchangeopslab.com
- Astro 5 website deployed through Cloudflare Pages from GitHub.
- Existing homepage, Technical Guides, PowerShell Gallery, services, contact and policy pages remain live.
- Exchange Server Subscription Edition CU1 article is live:
  - Route: `/blog/exchange-server-se-cu1-upgrade-guide/`
  - Article updated with SEO-focused headings, quick summary, table of contents, FAQ and PowerShell commands.
  - Astro production build completed successfully.
  - Cloudflare Pages deployment completed successfully.
- Technical Guides index updated with the Exchange SE CU1 article.
- Homepage Latest Guidance section updated with the Exchange SE CU1 article.
- Homepage guide count updated from twelve to thirteen.
- Astro sitemap is generated during the production build.

## Created but not uploaded

- Exchange Sizing Assistant.
- CVE-2026-105519 IIS security update article.

## Uploaded but not tested

- None currently recorded.

## Planned

1. Verify the Exchange SE CU1 article card and URL from both the homepage and Technical Guides page.
2. Confirm the CU1 article URL appears in the generated sitemap.
3. Use Google Search Console URL Inspection for the CU1 article and request indexing.
4. Review and publish the CVE-2026-105519 IIS security update article.
5. Review the Exchange Sizing Assistant package against the current repository.
6. Upload and test all sizing routes and downloads.
7. Add the Sizing Assistant homepage card only after a successful production deployment and route validation.
8. Add a favicon and social-sharing image.
9. Continue the ExchangeOpsLab article roadmap and PowerShell command library.

## Deployment log

| Date | Change | Astro build | Cloudflare deployment | Production validation |
|---|---|---|---|---|
| 14 Dec 2026 | Exchange SE CU1 article published | Successful | Successful | Article route confirmed working |
| 14 Dec 2026 | Added CU1 article to Technical Guides index | Successful deployment reported | Successful deployment reported | Verify card and link |
| 14 Dec 2026 | Added CU1 article to homepage | Successful deployment reported | Successful deployment reported | Verify card and link |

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
