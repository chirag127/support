---
okf_version: "0.3"
title: Support knowledge
description: Durable notes for the shared support repository.
license: MIT
---

# Support knowledge

- Purpose: one public place for questions, bugs and feature requests across all projects.
- Templates live in `.github/ISSUE_TEMPLATE/`. Blank issues are off so every issue names a project.
- Clear Paper is retired (2026-12-10), so it is no longer listed as a project.
- Decision 2026-12-11 (owner, repo cleanup form): `oriz-support` is merged into this repo and then deleted. The support.oriz.in page now lives in `site/index.html` here.
- Hosting (2026-12-11): Worker `support` with static assets from `site/` (free tier), deployed by `wrangler deploy`. `support.oriz.in` is a Worker custom domain from `wrangler.jsonc` routes.
- Gotcha (2026-12-11): wrangler 4.173.1 `pages project create` now makes a Worker, not a Pages project, and writes a `wrangler.jsonc`. Use `wrangler deploy`.
- Gotcha (2026-12-11): a Worker custom domain fails with code 100117 while a manual DNS record for the host exists. The stale CNAME `support.oriz.in -> oriz-support.pages.dev` was deleted so the custom domain could attach.
- The page is plain HTML with inline CSS tokens and a dark mode. Clear Paper CSS is no longer loaded because Clear Paper is retired.
- The old Pages project `oriz-support` no longer existed on 2026-12-11, so support.oriz.in returned Cloudflare error 1014 until this repo deployed. An old Worker named `oriz-support` (last changed 2026-12-08) still exists in the account.
