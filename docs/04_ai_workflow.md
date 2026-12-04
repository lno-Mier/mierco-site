# T7. AI workflow and agentic code review

Version 1.1, 2026-12-04. The full prompts and responses are in `03_AI_Evidence.pdf`. Their source files
(`ai-evidence/full/`) stay on my PC, because the repository is public.

## 1. Tools

| Tool | Model (when visible) | Access | Used for |
|---|---|---|---|
| Claude Code, desktop app | Claude Opus 5.5 (`claude-opus-5-5`) | Desktop app on my PC | **Vibe-coding platform**: first usable version; planning, requirements and design docs, design mockups and logo, refactoring, PHP endpoint, tests, debugging, internal review |
| Bolt.new | — | — | Planned at first, **not used**: on 2026-12-02 I chose to generate the first version in Claude Code (see `docs/01_requirements.md`, change history 1.1) |
| Perplexity | shown in the UI | Browser, free | Checking hosting constraints with sources |
| Gemini | shown in the UI | Browser, free | Translation and bias review |
| ChatGPT | shown in the UI | Browser, free | Independent agentic code review |

**Context-engineering rule.** Every prompt includes the requirement IDs, the repository map (`AGENTS.md`),
the constraints (InfinityFree, no invented facts, privacy) and the relevant files. No vague prompts like
"make me a website".

## 2. AI-use record

At least 6 meaningful exchanges are required, covering planning, implementation, testing, debugging,
refactoring and review.

| # | Date | Tool / model | Phase | Prompt summary | Output used | Problems found | Changes I made | Verification | Evidence file |
|---|---|---|---|---|---|---|---|---|---|
| E-01 | 2026-11-27 | Claude Code / Claude Opus 5.5 | Planning (idea) | Is a Telegram bot that cuts YouTube/stream videos into shorts feasible? Stack, website + mini app, server needs, free prototype | Architecture for the *Mierco Clips* case study (yt-dlp, ffmpeg, Whisper, LLM selection) | Prices and limits given only as estimates; hosting claims not verified | Case study marked "concept"; facts limited to what is verifiable | Checked my PC specs with a command (RTX 4060, 16 GB RAM) | `ai-evidence/full/E-01_planning_idea.md` |
| E-02 | 2026-12-01 | Claude Code / Claude Opus 5.5 (Claude Design canvas) | Design | UI mockups of the app (5 screens), 5 logo directions for "Mierco", merge of variants 1 and 4 | Logo variant B (sliced "mierc▶", rounded font); dark/lime design tokens | First logo SVG export used clip-path, which some renderers ignored | Rewrote the logo as explicit paths (`brand/*.svg`) | Rendered the SVGs to PNG and compared them with the canvas | `ai-evidence/full/E-02_design_and_logo.md` |
| E-03 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Planning | Read the TSIS #01 brief (55 slides); plan T1–T8; choose stack and AI tools; write requirements, design, UML, prompts | `docs/01…06`, `AGENTS.md`, `README.md`, prompts, diagrams, wireframes | The first idea (a site about the app only) did not meet the brief's required content | Switched to a personal site with the app as the main case study (my decision) | Compared every requirement in the brief with the docs (§ "Compliance" in the report) | `ai-evidence/full/E-03_planning_tsis.md` |
| E-04 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Implementation + debugging | `prompts/01_initial_build.md`: generate the first version (Astro, 3 languages, design tokens, routing, a11y criteria) | The whole `site/` v0.1.0 (commit `921e181`) | (1) the logo's lower half was shifted down because the CSS `translate` property was lost in the build; (2) `src/content/` is reserved by Astro 7; (3) 768 px was too narrow for the full navigation | (1) both logo copies placed in one grid cell; (2) content moved to `src/data/`; (3) menu breakpoint set to 900 px; all recorded in the requirements change history | `astro check` 0 errors, html-validate 0 errors, linkinator 0 broken links, `check-i18n` key parity; browser checks of switching, menu, form validation, 375 px layout | `ai-evidence/full/E-04_first_version.md` |
| E-05 | 2026-12-04 | Perplexity (free search) | Planning (verification) | `prompts/04`: 10 questions about InfinityFree limits | Hosting constraints table (T8) | It said the database count is unclear; most sources are forum posts | Privacy text now names the `__test` cookie | Checked on the live site: PHP 8.4.28, redirects, 404, CSP header, `__test` cookie | `ai-evidence/full/E-05_perplexity_hosting.md` |
| E-06 | 2026-12-04 | Claude Code / Claude Opus 5.5 | Refactoring | Apply the verified review findings | Changes in `contact.php`, 404 page, release check, privacy text | See section 3 | See section 3 | All release checks, then live tests | `ai-evidence/full/E-11_testing_refactoring.md` |
| E-07 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Implementation (security) + refactoring | Build the server part of the form: `contact.php`, `.htaccess`, config template, schema | `contact.php`, both `.htaccess` files, `server/`, `tests/contact-api.console.js`, external `public/js/` scripts (DD-07) | Astro inlines scripts, so a strict CSP would block them; the privacy text did not mention the IP hash; a client timestamp check depends on clock sync | Scripts moved to external files; privacy text corrected in 3 languages; time check uses elapsed time | 0 inline scripts in `dist/`, all checks green, browser test of the form payload and menu; **PHP not executed locally (no runtime): TC-10…TC-12 on the hosting** | `ai-evidence/full/E-07_contact_backend.md` |
| E-08 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Implementation (content, translation) | My questionnaire answers → content in kk/ru/en; show the logo and the app mockups in the case study | `content/about-me.md`, `site/src/data/*.json`, 6 WebP images rendered from the design files, skills and logo blocks | The KBTU major is missing; my email is personal (not published); one answer contained a private study detail | Major left as `TODO` and asked; email kept out of the site and repo; Linear Algebra shows only the lesson learned | Build, html-validate, links, check-i18n (only the major TODO left), browser check of kk/ru/en pages and the images | `ai-evidence/full/E-08_content_translation.md` |
| E-11 | 2026-12-04 | Claude Code / Claude Opus 5.5 | Testing / debugging | Test the deployed site and fix defects | Test results (T6), defects D-01…D-05; report PDFs and slides; a first draft of the reflection, which I replaced with my own version | A lost click in the form; missing `config.php` | Form script fixed | Re-test on the live site | `ai-evidence/full/E-11_testing_refactoring.md` |
| E-09 | 2026-12-04 | Gemini (Auto) | Testing (translation) | `prompts/02`: review kk, ru, en | 6 of 9 suggestions as written | 2 fixes were unnatural or inconsistent Kazakh; 1 changed my own words | 2 reworded, 1 rejected | Compared with the English text and my answers; a Kazakh reader still has to confirm | `ai-evidence/full/E-09_gemini_translation.md` |
| E-10 | 2026-12-04 | ChatGPT (free) | Review | `prompts/03` + repository zip | 15 findings | Some did not apply (section 3) | Section 3 | Each listed finding checked in the code or on the site | `ai-evidence/full/E-10_chatgpt_review.md` |

## 3. Agentic code review: decisions

Reviewer: ChatGPT (E-10). Claude Code checked each finding in the code or on the live site and drafted the
decisions.

| # | Finding | Decision | Reason | Evidence |
|---|---|---|---|---|
| R-01 | SEC-01: patronymic in the public repository | **Accepted** | It breaks my own privacy rules | Removed from files and, with my approval, from Git history |
| R-02 | REL-01: release check passes without a build | **Accepted** | Reproduced | Exit code is now 1 |
| R-03 | DEP-01: no alternative link in the no-JavaScript error | **Accepted** | AC-08 asks for it | `contact.php` prints the Telegram link |
| R-04 | DOC-01: outdated versions in the documents | **Accepted** | README said v0.1.0 | README, package and design document updated |
| R-05 | SEC-02: 90-day deletion is not guaranteed | **Corrected** | True, but I have no scheduler set up on the free plan | Cleanup runs before the rate limit; the privacy text says exactly when old messages are deleted |
| R-06 | REQ-03: no shared header on the 404 page | **Corrected** | The full menu exists in one language, the 404 page in three | The logo is now in a `<header>` |
| R-07 | REQ-01: Mierco Clips technologies look invented | **Rejected** | They come from the planning session (E-01) and are labelled as planned | `ProjectCard.astro`, label "Planned technologies" |
| R-08 | A11Y-01: no skip link on the chooser and 404 page | **Rejected** | These pages have no menu to skip | WCAG 2.4.1 covers repeated blocks |

**Gemini (E-09).** Accepted: suggestions 1, 2, 3, 4, 6, 8. Corrected: 5 ("ең сәтті сәттерді" repeats the same
root) and 7 (wrong ending). Rejected: 9, because the Russian text keeps my own wording.

## 4. Evaluation of the AI workflow

- **Worked well:** exact requirements and file maps in prompts gave a usable first version; a second AI found
  problems the first one had missed, such as personal data in the repository.
- **Went wrong:** Claude Code wrote a privacy text that was not true for this hosting, put private details into
  documents, and produced a form that lost a click. Gemini suggested unnatural Kazakh. ChatGPT reported some
  issues that did not apply.
- **Lesson:** AI output has to be tested on the real site. The lost click was visible only in a browser test.
