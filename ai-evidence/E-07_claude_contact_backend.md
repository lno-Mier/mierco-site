# E-07 — Claude Code — contact form server part, .htaccess and CSP

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Tool | Claude Code, desktop app |
| Model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Phase | Implementation (security), refactoring, testing |
| Related IDs | B-11, B-12, FR-08, FR-13, NFR-04, NFR-05, NFR-10, AC-08, AC-12, TC-10…TC-13, TC-18, TC-19 |

## Exact prompt

Claude Code offered the next step: «Пока жду анкету, сделать серверную часть формы (PHP + .htaccess)?»
("While waiting for the questionnaire, build the server part of the form (PHP + .htaccess)?").
My answer: «Да, делай» ("Yes, do it"). The context was `AGENTS.md`, `docs/01_requirements.md` (B-11, B-12,
AC-08) and `docs/03_design.md` §3.4 and §7 (storage design and threat model).

## Complete response

The complete response is in the exported session transcript. Summary:

1. Checked the local environment: no PHP and no running Docker, so the PHP code could not be executed
   locally.
2. **Found a CSP problem before deployment:** Astro inlines its `<script>` blocks into the HTML (17 inline
   scripts in `dist/`), so a strict `script-src 'self'` would block the menu, the form and the root
   redirect. The fix was to move the scripts to `public/js/site.js`, `contact-form.js` and
   `lang-redirect.js`, loaded with `<script src defer>`. Recorded as design decision DD-07.
3. **`public/api/contact.php`:**
   - accepts JSON (from JS) and form posts (no JS);
   - 405 for non-POST; 10 KB body limit (413);
   - honeypot field; minimum 3 s on the page, measured in the browser (`elapsed_ms`), so server and
     client clocks don't need to match;
   - authoritative validation: name 2–100 characters, email per `FILTER_VALIDATE_EMAIL`, message 2–2000
     characters, control characters removed;
   - PDO prepared statements; rate limit of 5 per hour per salted IP hash and 100 per day in total;
     90-day retention purge;
   - generic error codes, `display_errors` off, errors only in the server log;
   - for browsers without JS, a translated HTML reply that reads its texts from
     `api/contact-messages.json`, generated at build time from the i18n files, so no text is duplicated.
4. **`public/.htaccess`:** HTTPS redirect (with an `X-Forwarded-Proto` guard against loops), `ErrorDocument
   404`, CSP and other security headers, caching. Every block is inside `<IfModule>`. HSTS stays off until
   HTTPS is verified. **`public/api/.htaccess`:** denies `config*.php`.
5. **`site/server/config.example.php`** and **`schema.mysql.sql`** are kept outside `public/`, so they are
   never deployed.
6. **Privacy text** in kk, ru and en now discloses the IP hash. The docs are updated (T2, NFR-04, design
   §3.4 and §7).
7. **`site/tests/contact-api.console.js`:** 9 non-destructive and 6 optional writing test cases for the
   deployed endpoint, run in the browser console (the InfinityFree browser check does not block it).

## My evaluation

**Accepted:** everything above.

**Problems found:**

- The CSP and inline-script conflict would have broken the site after deployment. It was found by
  inspecting `dist/` before uploading.
- The privacy statement did not mention the IP hash. Storing it without saying so would have been
  inaccurate, so the statement was corrected in three languages.
- The first draft of the time check compared a client timestamp with server time. This is unreliable when
  the clocks differ, so it was replaced by the elapsed time measured in the browser.

**Not yet verified:** the PHP code has not been executed, because there is no PHP runtime locally. It was
reviewed line by line for syntax and PHP 8.0 compatibility (`str_starts_with`, and a fallback when
`mbstring` is missing). TC-10…TC-12 will run on InfinityFree.

**Verification done:**

| Check | Result |
|---|---|
| Inline `<script>` blocks in `dist/` after the change | 0 (before: 17); external: `site.js` ×15, `contact-form.js` ×3, `lang-redirect.js` ×1 |
| `dist/api/` | `contact.php`, `contact-messages.json` (kk/ru/en messages), `.htaccess`; no `config.php` |
| `astro check` | 0 errors, 0 warnings (1 style hint in `contact-form.js`) |
| html-validate / linkinator / check-i18n | 0 errors / 34 links, 0 broken / key parity OK |
| Browser `/ru/contact/` | Empty submit gives 3 Russian errors and focus on the name field; valid submit sends `{name, email, message, website, lang: "ru", elapsed_ms > 0}`; with no PHP in the local preview, the translated server error is shown |
| Browser, 375 px | Menu opens; Esc closes it and returns focus to the button; no horizontal scroll; reveal animation is active |
