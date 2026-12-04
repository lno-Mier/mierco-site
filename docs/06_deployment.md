# T8. Deployment and launch

Version 1.1, 2026-12-04.

## 1. Hosting constraints 

Sources: Perplexity (E-05) and checks on the live site.

| Topic | What I expect | Affects | Verified (source) |
|---|---|---|---|
| Runtime | Apache + PHP 8.x, no Node.js | Build locally, upload `dist/` (DD-01) | PHP 8.4.28 on the live server |
| Database | MySQL available, only from scripts on the same account | `contact.php` (DD-03) | Panel provides MySQL; remote access is not allowed (E-05) |
| Outgoing mail | `mail()` not available on the free plan | No email notifications (exclusion X5) | Not available (E-05) |
| HTTPS | Free SSL for the free subdomain, possibly issued from the control panel | NFR-05, TC-18 | Works on the live site |
| `.htaccess` | Rewrite, ErrorDocument and Header directives supported | HTTPS redirect, 404, security headers | Redirect, 404 and headers work on the live site |
| Anti-bot JS challenge | Non-browser clients (curl, link checkers) may receive a challenge page | Deployed tests run in a real browser (R1) | `__test` cookie seen in the browser |
| Limits | Daily hits, inode and file-size limits; deactivation rules | Keep `dist/` small; log in regularly | 50,000 hits a day (E-05, not tested) |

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
root `htdocs`; the first attempt failed with "A DNS error occurred", the retry worked); HTTPS works, the MySQL database
exists; `config.php` was missing at first and was added on 2026-12-04 (defect D-01). The repository is public at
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
| v0.1.0 (prototype) | 2026-12-02 | `82add35` | https://24b031905.freedev.app | First deployment |
| v1.0.0 (final) | 2026-12-04 | tag `v1.0.0` | https://24b031905.freedev.app | Hosting adds a browser check and the `__test` cookie |
| v1.0.1 (submission) | 2026-12-04 | tag `v1.0.1` | https://24b031905.freedev.app | Same website as v1.0.0; final documents |

## 5. Launch evidence checklist

- [x] The public HTTPS URL opens; the certificate is valid (ZeroSSL, TLS 1.3, until 2027-02-02).
- [x] Screenshots: Home in kk, ru and en (desktop); Projects and Contact on a phone; the 404 page.
- [x] Every language, page and menu path checked on the deployed site (`docs/05_testing.md`, section 1a).
- [x] A valid form message is accepted and stored (TC-11).
- [x] Final commit tagged `v1.0.1`; the release zip is archived on my PC.
- [x] `submission/04_Demo.txt` filled in.
- [x] Reflection written (`docs/07_reflection.md`, 567 words).
