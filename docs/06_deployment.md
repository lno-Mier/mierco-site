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
   neutral name and update the README, the docs and `04_Demo.txt`.
3. **SSL Certificates:** request or activate the certificate for the subdomain and wait until it is active.
4. **MySQL Databases:** create the database `contact`. Note the host, database name, user and password
   **only** in the local `config.php`.
5. **phpMyAdmin:** run the `CREATE TABLE contact_messages …` statement from `docs/03_design.md` §3.4.

## 3. Release procedure (every deployment)

```text
1. cd site && npm ci && npm run build && npm run validate && npm run links   # all green
2. Check: no "TODO" in dist/ (grep), config.php NOT inside dist/
3. Zip the CONTENTS of site/dist/ → release-vX.Y.Z.zip
4. InfinityFree → File Manager → htdocs/ → Upload & Unzip the zip
   (first time: also upload api/config.php created from config.example.php)
5. Open the HTTPS URL and run the deployed tests in docs/05_testing.md
6. git tag -a vX.Y.Z -m "Release vX.Y.Z" && git push --tags
7. Record the release in the table below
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
