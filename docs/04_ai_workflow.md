# T7. AI workflow and agentic code review

Version 1.0, 2026-12-02. Full prompts and responses are in `ai-evidence/` (the source for
`03_AI_Evidence.pdf`).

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
| E-01 | 2026-11-27 | Claude Code / Claude Opus 5.5 | Planning (idea) | Is a Telegram bot that cuts YouTube/stream videos into shorts feasible? Stack, website + mini app, server needs, free prototype | Architecture for the *Mierco Clips* case study (yt-dlp, ffmpeg, Whisper, LLM selection) | Prices and limits given only as estimates; hosting claims not verified | Case study marked "concept"; facts limited to what is verifiable | Checked my PC specs with a command (RTX 4060, 16 GB RAM) | `ai-evidence/E-01_claude_idea.md` (transcript export) |
| E-02 | 2026-12-01 | Claude Code / Claude Opus 5.5 (Claude Design canvas) | Design | UI mockups of the app (5 screens), 5 logo directions for "Mierco", merge of variants 1 and 4 | Logo variant B (sliced "mierc▶", rounded font); dark/lime design tokens | First logo SVG export used clip-path, which some renderers ignored | Rewrote the logo as explicit paths (`brand/*.svg`) | Rendered the SVGs to PNG and compared them with the canvas | `ai-evidence/E-02_claude_design.md` (transcript export) |
| E-03 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Planning | Read the TSIS #01 brief (55 slides); plan T1–T8; choose stack and AI tools; write requirements, design, UML, prompts | `docs/01…06`, `AGENTS.md`, `README.md`, prompts, diagrams, wireframes | The first idea (a site about the app only) did not meet the brief's required content | Switched to a personal site with the app as the main case study (my decision) | Compared every requirement in the brief with the docs (§ "Compliance" in the report) | `ai-evidence/E-03_claude_planning.md` (transcript export) |
| E-04 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Implementation + debugging | `prompts/01_initial_build.md`: generate the first version (Astro, 3 languages, design tokens, routing, a11y criteria) | The whole `site/` v0.1.0 (commit `7754522`) | (1) the logo's lower half was shifted down because the CSS `translate` property was lost in the build; (2) `src/content/` is reserved by Astro 7; (3) 768 px was too narrow for the full navigation | (1) both logo copies placed in one grid cell; (2) content moved to `src/data/`; (3) menu breakpoint set to 900 px; all recorded in the requirements change history | `astro check` 0 errors, html-validate 0 errors, linkinator 0 broken links, `check-i18n` key parity; browser checks of switching, menu, form validation, 375 px layout | `ai-evidence/E-04_claude_initial_build.md` |
| E-05 | | Perplexity | Planning (verification) | `prompts/04_perplexity_infinityfree_check.md` | | | | | `ai-evidence/02_perplexity_hosting.md` |
| E-06 | | Claude Code | Refactoring | Review and refactor the first version against AGENTS.md | | | | | |
| E-07 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Implementation (security) + refactoring | Build the server part of the form: `contact.php`, `.htaccess`, config template, schema | `contact.php`, both `.htaccess` files, `server/`, `tests/contact-api.console.js`, external `public/js/` scripts (DD-07) | Astro inlines scripts, so a strict CSP would block them; the privacy text did not mention the IP hash; a client timestamp check depends on clock sync | Scripts moved to external files; privacy text corrected in 3 languages; time check uses elapsed time | 0 inline scripts in `dist/`, all checks green, browser test of the form payload and menu; **PHP not executed locally (no runtime): TC-10…TC-12 on the hosting** | `ai-evidence/E-07_claude_contact_backend.md` |
| E-08 | 2026-12-02 | Claude Code / Claude Opus 5.5 | Implementation (content, translation) | My questionnaire answers → content in kk/ru/en; show the logo and the app mockups in the case study | `content/about-me.md`, `site/src/data/*.json`, 6 WebP images rendered from the design files, skills and logo blocks | The KBTU major is missing; my email is personal (not published); one answer contained a private study detail | Major left as `TODO` and asked; email kept out of the site and repo; Linear Algebra shows only the lesson learned | Build, html-validate, links, check-i18n (only the major TODO left), browser check of kk/ru/en pages and the images | `ai-evidence/E-08_claude_content.md` |
| E-11 | | Claude Code | Testing / debugging | Run the test plan, fix defects | | | | | |
| E-09 | | Gemini | Testing (translation) | `prompts/02_gemini_translation_review.md` | | | | | `ai-evidence/05_gemini_translation.md` |
| E-10 | | ChatGPT | Review | `prompts/03_chatgpt_code_review.md` | | | | | `ai-evidence/07_chatgpt_review.md` |

## 3. Agentic code review: decisions

Reviewers: ChatGPT (independent, E-10) and Claude Code (E-08). I verify every important finding myself
before I decide.

| # | Reviewer | Finding (file:line) | Decision | My reason | Evidence (test, commit, screenshot) |
|---|---|---|---|---|---|
| R-01 | | | Accepted | | |
| R-02 | | | Accepted | | |
| R-03 | | | Accepted | | |
| R-04 | | | Corrected (the finding is valid but the proposed fix was wrong or incomplete) | | |
| R-05 | | | Rejected | | |

## 4. Evaluation of the AI workflow

To be written at the end: what the AI did well, where it was wrong (invented facts, outdated hosting
information, accessibility mistakes), how context engineering changed the quality, and what I would do
differently.
