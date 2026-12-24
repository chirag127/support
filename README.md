# Support

Help for every project by Chirag Singhal: VS Code extensions, themes, browser extensions, userscripts and websites.

## Get help

1. Search [existing issues](https://github.com/chirag127/support/issues?q=is%3Aissue) first.
2. If nothing matches, [open a new issue](https://github.com/chirag127/support/issues/new/choose) and pick a template:
   - **Bug report:** something is broken.
   - **Question:** you need help using a project.
   - **Feature request:** you want something new.
3. Name the project and its version. Add steps and a screenshot if you can.

Issues in a project's own repository are fine too. This repository is the single place when you are not sure where to ask.

## Projects

- Websites and web tools: [oriz.in](https://oriz.in).
- VS Code extensions by publisher [Chiragsinghal](https://marketplace.visualstudio.com/publishers/Chiragsinghal) and [chirag127](https://marketplace.visualstudio.com/publishers/chirag127).
- All other public repositories: [github.com/chirag127](https://github.com/chirag127?tab=repositories).

## Security

Do not report security problems in a public issue. Use [private vulnerability reporting](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability) on the project's repository.

## Contact

- Website: [oriz.in](https://oriz.in)
- GitHub: [@chirag127](https://github.com/chirag127)
- LinkedIn: [chirag127](https://www.linkedin.com/in/chirag127)
- X (Twitter): [@singhal127](https://x.com/singhal127)

## Website

This repository is also the source for [support.oriz.in](https://support.oriz.in). It replaced the old `oriz-support` repository on 2026-12-11.

- Static HTML in `site/`. No build step. A small theme listener follows the system preference while preserving explicit light/dark overrides.
- Hosting: a Cloudflare Worker named `support` that serves `site/` as static assets (free tier). There is no Worker code. Config is in `wrangler.jsonc`.
- `.github/workflows/deploy.yml` runs `wrangler deploy` on every push to `main` that changes `site/`, `wrangler.jsonc` or the workflow.
- Secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (repo secrets).
- Domain: `support.oriz.in` is a Worker custom domain, set by the `routes` entry in `wrangler.jsonc`.
- Manual deploy: `pnpm dlx wrangler@4.173.1 deploy` with the two variables set.
