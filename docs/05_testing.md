# T6. Testing, security and quality

Version 1.0 (plan), 2026-12-02. Results are filled in during iteration 2. Every acceptance criterion maps to
at least one test.

Environments:

- **LOCAL:** `npm run build && npm run preview` on Windows 11.
- **DEPLOYED:** `https://24b031905.freedev.app` (InfinityFree).

Browsers: Chrome, Firefox and Edge (latest) on Windows; Chrome on Android; Safari on iOS (if available).

---

## 1. Test cases

| ID | Area | Test | Steps (short) | Expected result | Type | Env |
|---|---|---|---|---|---|---|
| TC-01 | Navigation | Header links on every page | Open each of the 15 pages, click all 5 nav links and the logo | Correct page opens; current link has `aria-current="page"` | Manual + automated link check | LOCAL, DEPLOYED |
| TC-02 | Language | Switcher keeps the current page | On `/en/projects/` click ҚАЗ, then РУС; repeat on every page | `/kk/projects/`, then `/ru/projects/`; content in the chosen language | Manual | LOCAL, DEPLOYED |
| TC-03 | Language | `lang`, title, description, hreflang | Script parses all HTML in `dist/` | `lang` matches the folder; titles unique and translated; 4 hreflang links per page | Automated (script) | LOCAL |
| TC-04 | Language | Root redirect | Open `/` with browser language kk, then ru, then en; once with JS disabled | Redirect to `/kk/`, `/ru/`, `/en/`; without JS three links are shown | Manual | DEPLOYED |
| TC-05 | Language | Completeness of translations | Script compares keys in kk/ru/en JSON; grep for `TODO` | Same key sets; 0 `TODO` in the release build | Automated (script) | LOCAL |
| TC-06 | Responsive | Layout at 320, 375, 768, 1280 px | DevTools device toolbar on all 5 pages | No horizontal scroll; menu button below 768 px; text ≥ 16 px | Manual + screenshots | LOCAL, DEPLOYED |
| TC-07 | Responsive | Mobile menu | Open and close by tap, by Enter and with Esc | `aria-expanded` toggles; focus returns to the button; language switcher reachable in 1 tap | Manual | DEPLOYED |
| TC-08 | Links | Broken links and missing assets | `npm run links` on `dist/`; browser Network tab on the deployed site | 0 broken internal links, 0 404 for assets | Automated + manual | LOCAL, DEPLOYED |
| TC-09 | Form | Client validation | Submit an empty form, an invalid email ("mansur@") and a message of 5 characters, in each language | Translated error under each field; `aria-invalid`; focus on the first invalid field; no request sent | Manual | LOCAL |
| TC-10 | Form | Server validation and anti-spam | Paste `site/tests/contact-api.console.js` into the DevTools console on the deployed Contact page: GET, invalid JSON, missing fields, bad email, too short or too long message, body > 10 KB, honeypot filled, sent < 3 s | 405 method; 400 or 422 validation; 413 for the large body; 400 spam; no DB row for rejected requests | Semi-automated (console script) | DEPLOYED |
| TC-11 | Form | Successful submission, storage and rate limit | Send a valid message in kk through the form; then run the console script with `WRITE = true` (6 valid messages) | Translated success message; a row in `contact_messages` with `lang = 'kk'` and no plain IP; the 6th message in an hour gets 429 rate_limited | Manual | DEPLOYED |
| TC-12 | Error handling | Server or network failure | Temporarily break the DB password in `config.php` (or go offline in DevTools) and submit | Translated failure message + Telegram link; no PHP error text shown | Manual | DEPLOYED |
| TC-13 | Error handling | 404 page | Open `/en/does-not-exist/` and `/random.html` | Mierco 404 page, HTTP status 404, links to 3 home pages | Manual + `curl -I` | DEPLOYED |
| TC-14 | Accessibility | Automated scan | Lighthouse (Accessibility) and axe DevTools on Home, Projects and Contact (each language once) | 0 serious or critical issues; Lighthouse Accessibility ≥ 95 | Automated tool | DEPLOYED |
| TC-15 | Accessibility | Keyboard-only walkthrough | Use Tab, Shift+Tab, Enter and Esc through Home → Contact and send the form | Skip link is first; logical order; visible focus; no keyboard trap | Manual | LOCAL |
| TC-16 | Accessibility | Screen-reader spot check | NVDA (Windows) on Home and Contact | Landmarks announced; image alts meaningful; form errors announced | Manual | LOCAL |
| TC-17 | Compatibility | Cross-browser | Home, Projects and Contact in Chrome, Firefox, Edge, Chrome Android, Safari iOS | Same layout and behaviour; no console errors | Manual | DEPLOYED |
| TC-18 | Security | HTTPS and headers | Open `http://…` ; `curl -I https://…`; check DevTools Security tab | Redirect to HTTPS; valid certificate; no mixed content; CSP, nosniff, Referrer-Policy present | Manual + curl | DEPLOYED |
| TC-19 | Security | No secrets in the repository | `git grep -nE "password|passwd|secret|DB_PASS"` and a check of `.gitignore` | Only placeholders in `config.example.php`; `config.php` not tracked | Automated | LOCAL |
| TC-20 | Encoding | Kazakh letters render | Open `/kk/` on desktop and phone; look for ә ғ қ ң ө ұ ү һ і | All letters render in Nunito with no fallback boxes | Manual + screenshot | DEPLOYED |
| TC-21 | Performance | Lighthouse performance | Lighthouse mobile on `/en/` and `/kk/projects/` | Performance ≥ 90; page weight ≤ 1 MB | Automated tool | DEPLOYED |
| TC-22 | Quality | HTML validity | `npm run validate` | 0 errors | Automated | LOCAL |
| TC-23 | Maintainability | Content separation | Change one string in `ru.json`, rebuild, diff `dist/` | Only `dist/ru/**` files change | Manual | LOCAL |
| TC-24 | Usability | User test with another person | A classmate does 5 tasks (find the KBTU major, switch to Kazakh on Projects, find a subject description, send a message, find the privacy statement) on a phone; think aloud | Tasks completed; problems recorded as defects | Manual (user test) | DEPLOYED |

## 2. Requirements traceability matrix

| Acceptance criterion | Requirements | Test(s) | Result | Evidence |
|---|---|---|---|---|
| AC-01 | FR-01 | TC-01, TC-06 | Not run | |
| AC-02 | FR-03, FR-04 | TC-01, TC-05, TC-24 | Not run | |
| AC-03 | FR-02, NFR-09 | TC-02, TC-03 | Not run | |
| AC-04 | FR-02, FR-11 | TC-06, TC-07 | Not run | |
| AC-05 | NFR-01 | TC-06, TC-07, TC-17 | Not run | |
| AC-06 | FR-06 | TC-01, TC-08, TC-14 | Not run | |
| AC-07 | FR-08 | TC-09, TC-16 | Not run | |
| AC-08 | FR-08, FR-13, NFR-05, NFR-10 | TC-10, TC-11, TC-12 | Not run | |
| AC-09 | NFR-03 | TC-15 | Not run | |
| AC-10 | NFR-03, FR-11 | TC-03, TC-14, TC-16 | Not run | |
| AC-11 | FR-09 | TC-05, TC-24 | Not run | |
| AC-12 | FR-10 | TC-13 | Not run | |
| AC-13 | NFR-07 | TC-23 | Not run | |
| (NFR-04 Privacy) | NFR-04 | TC-18 (no third-party requests in the Network tab), TC-19 | Not run | |
| (NFR-06 Performance) | NFR-06 | TC-21 | Not run | |
| (NFR-08 Compatibility) | NFR-08 | TC-17 | Not run | |
| (Encoding) | NFR-09 | TC-20 | Not run | |

## 3. Defect log

| ID | Found by (test or person) | Description | Severity | Fix (commit) | Re-test |
|---|---|---|---|---|---|
| | | | | | |

## 4. User test record (TC-24)

| Field | Value |
|---|---|
| Participant | (role only, e.g. "classmate, native Kazakh speaker") |
| Date, device, browser | |
| Tasks and outcome | |
| Observations and quotes | |
| Defects created | |

## 5. Security and dependability review

| Item | How it is handled | Verified by |
|---|---|---|
| HTTPS | InfinityFree SSL certificate + `.htaccess` redirect; HSTS after verification | TC-18 |
| Input validation | Client-side (UX) and server-side (authoritative) in `contact.php` | TC-09, TC-10 |
| Secret handling | `config.php` git-ignored and blocked by `.htaccess`; no secrets in the report or AI prompts | TC-19 |
| Authentication | Not implemented on purpose (DD-05); nothing private is published | Design review |
| Graceful failure | Generic JSON error codes; translated messages; alternative contact link; custom 404 | TC-12, TC-13 |
| Backup of source files | Git repository pushed to GitHub; release tag `v1.0.0`; zip of `dist/` kept with the submission | Release checklist (T8) |
