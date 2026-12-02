# T8. Deployment and launch

Version 1.0 (plan), 2026-12-02.

## 1. Hosting constraints (to confirm with sources)

Fill in the "Verified" column from the Perplexity answer (`ai-evidence/02_perplexity_hosting.md`) and from
the sources you opened yourself.

| Topic | What I expect | Affects | Verified (source) |
|---|---|---|---|
| Runtime | Apache + PHP 8.x, no Node.js | Build locally, upload `dist/` (DD-01) | |
| Database | MySQL available, only from scripts on the same account | `contact.php` (DD-03) | |
| Outgoing mail | `mail()` not available on the free plan | No email notifications (exclusion X5) | |
| HTTPS | Free SSL for the free subdomain, possibly issued from the control panel | NFR-05, TC-18 | |
| `.htaccess` | Rewrite, ErrorDocument and Header directives supported | HTTPS redirect, 404, security headers | |
| Anti-bot JS challenge | Non-browser clients (curl, link checkers) may receive a challenge page | Deployed tests run in a real browser (R1) | |
| Limits | Daily hits, inode and file-size limits; deactivation rules | Keep `dist/` small; log in regularly | |

## 2. One-time setup (done by me in the browser)

1. Create an InfinityFree account. Use your own email, a unique password and 2FA if offered. **Never share
   this password with AI tools or in the report.**
2. **Create Account → free subdomain**: try `24b031905` on the `freedev.app` domain. If it is taken, pick a
   neutral name and update `site/astro.config.mjs` (`site`), the README, the docs and `04_Demo.txt`.
3. **SSL Certificates:** request or activate the certificate for the subdomain and wait until it is active.
   Until then, comment out the HTTPS redirect block (section 1) in `htdocs/.htaccess`.
4. **MySQL Databases:** create a database (for example `contact`). Write down the host, database name and user.
5. **phpMyAdmin:** run `site/server/schema.mysql.sql` (creates `contact_messages`).
6. **Create `config.php` on the server:** File Manager → `htdocs/api/` → New File `config.php` → paste
   `site/server/config.example.php` and fill in the DSN, user, password and a long random `ip_salt`. Do it
   directly on the server, so the real password never touches the repository or an AI tool.

**Setup status (2026-12-02):** hosting account and subdomain `24b031905.freedev.app` created (document
root `htdocs`; the first attempt failed with "A DNS error occurred", the retry worked); SSL, MySQL database,
table and server-side `config.php` done by me. The repository is public at
https://github.com/lno-Mier/mierco-site (commit author email replaced with the GitHub noreply address
before the first push, so no personal email is published).

## 3. Release procedure (every deployment)

```text
1. cd site && npm ci && npm run build
2. npm run validate && npm run links && npm run check:release      # all green, no TODO left
3. Check that dist/ contains .htaccess, api/.htaccess, api/contact.php and api/contact-messages.json,
   and does NOT contain config.php
4. Zip the CONTENTS of site/dist/ → release-vX.Y.Z.zip
   (Windows Explorer hides .htaccess files: check that both are inside the zip)
5. InfinityFree → File Manager → htdocs/ → Upload & Unzip the zip (config.php on the server is kept)
6. Open the HTTPS URL; run the deployed tests in docs/05_testing.md, including
   site/tests/contact-api.console.js in the browser console (TC-10, TC-11)
7. git tag -a vX.Y.Z -m "Release vX.Y.Z" && git push --tags
8. Record the release in the table below
```

## 4. Release log

| Version | Date | Commit | Public URL | Notes / hosting limitations observed |
|---|---|---|---|---|
| v0.1.0 (prototype, CP-03) | | | | |
| v1.0.0 (final) | | | | |

## 5. Launch evidence checklist

- [ ] Public HTTPS URL opens; the certificate is valid (screenshot of the padlock).
- [ ] Screenshots: Home in kk, ru and en (desktop); Projects and Contact on a phone; the 404 page.
- [ ] Every language, every navigation path, every asset and the form checked on the deployed site (TC-01…TC-21).
- [ ] Final commit ID and tag recorded; `dist` zip archived.
- [ ] `submission/04_Demo.txt` filled in.
- [ ] Reflection (400–600 words) written: `docs/07_reflection.md`.
