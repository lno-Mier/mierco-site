# Prompt 03: ChatGPT, independent agentic code review (T7)

**Where:** https://chatgpt.com (a model that can read uploaded files). Use it in **iteration 2**, after the
contact form, `contact.php` and `.htaccess` exist.
**How:** make a zip of the repository **without** `node_modules/`, `site/dist/` and `config.php`. Claude
Code can prepare it: `review-package.zip`. Attach the zip together with this prompt.

**After:**

1. Save the exact prompt and the full answer into `ai-evidence/07_chatgpt_review.md`.
2. For **every important finding**, verify it yourself: open the file and line, reproduce it, run the test.
3. Record the decision in `docs/04_ai_workflow.md` §3: at least 3 accepted, 1 corrected (the idea is right
   but the proposed fix is wrong or incomplete, so you apply a better one) and 1 rejected (the finding is
   wrong or doesn't apply), each with your reason and evidence.

---8<--- COPY FROM HERE ---8<---

Act as a senior software engineer doing an independent code review of a student's personal website before release. Be concrete and sceptical; prefer real defects over style opinions.

Context:
- Repository attached as a zip. Start by reading `AGENTS.md`, `README.md`, `docs/01_requirements.md` (functional requirements FR-01…FR-13, non-functional NFR-01…NFR-10, acceptance criteria AC-01…AC-13) and `docs/03_design.md` (architecture, threat model).
- Stack: Astro static site in `site/` (three languages kk/ru/en, content in `site/src/content/*.json`, UI strings in `site/src/i18n/*.json`), one PHP 8 endpoint `site/public/api/contact.php` writing to MySQL via PDO, Apache `.htaccess` in `site/public/.htaccess`. Hosting: InfinityFree free plan (no Node at runtime, no outgoing mail).
- `config.php` with real credentials is intentionally NOT included; `config.example.php` shows its shape.

Review the code against:
1. Requirements: is every FR and AC actually implemented? Point to files. Which are missing or only partially met?
2. Security: input validation, SQL injection, XSS, CSRF relevance, spam/rate limiting, secret handling, error disclosure, HTTP security headers and CSP, HTTPS redirect, file permissions, anything in the repo that should not be public.
3. Accessibility: WCAG 2.2 AA issues in the components (landmarks, headings, labels, focus, keyboard, aria usage, contrast, language attributes, alt text).
4. Internationalisation: hardcoded strings, missing keys, wrong `lang`/`hreflang`, language switcher correctness.
5. Maintainability: duplication, dead code, unused dependencies, naming, separation of content and presentation, README/AGENTS.md accuracy.
6. Dependability: graceful failure, what happens if the database is down, backups.

Output format:
- A table: ID | severity (critical / high / medium / low) | area | file:line | finding | evidence (quote the code) | suggested fix.
- Then the top 5 fixes in priority order.
- Then a list of things you could not verify from the code alone (for example deployed headers) and how the student should test them.
Do not rewrite the whole project; propose targeted changes.

---8<--- COPY TO HERE ---8<---
