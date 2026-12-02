# AGENTS.md — instructions for AI coding agents

Read this file before you change anything in this repository. It applies to every AI tool used on the
project: Claude Code, ChatGPT, Gemini, Perplexity and others.

## 1. Scope

A static, three-language (Kazakh `kk`, Russian `ru`, English `en`) personal website for **Mansur Murat**
(KBTU student, nickname **Mierco**), hosted on InfinityFree. Requirements live in `docs/01_requirements.md`.
Every change must trace to a requirement ID (FR-xx, NFR-xx, US-xx, AC-xx).

In scope: Home (intro + future plans), Education (KBTU, previous school, completed subjects), Projects
(including the *Mierco Clips* case study), Activities (hobbies, achievements, extracurricular), Contact
(links + form + privacy statement), and a 404 page.

Out of scope: authentication or private areas, CMS or blog, analytics or tracking, comments, the actual
clip-cutting service, paid services.

## 2. Repository map

| Path | Purpose |
|---|---|
| `site/` | Astro project (the website) |
| `site/src/i18n/{kk,ru,en}.json` | UI strings: navigation, buttons, labels, validation messages, metadata |
| `site/src/data/{kk,ru,en}.json` | Page content: bio, education, subjects, projects, activities, plans |
| `site/src/components/` | Reusable `.astro` components (Header, Logo, LanguageSwitcher, Footer, cards, form) |
| `site/src/layouts/BaseLayout.astro` | `<html lang>`, metadata, hreflang alternates, skip link |
| `site/src/pages/[lang]/...` | Routes generated for each language |
| `site/public/api/contact.php` | The only server-side code (contact form → MySQL) |
| `site/public/js/*.js` | Plain external scripts: menu, language memory, reveal, root redirect, form (strict CSP, DD-07) |
| `site/server/` | `config.example.php` and `schema.mysql.sql`: not deployed; the real `config.php` exists only on the server |
| `site/tests/contact-api.console.js` | Server-side tests of the endpoint, run in the browser console on the deployed site |
| `site/public/.htaccess` | HTTPS redirect, security headers, 404 handler |
| `content/about-me.md` | Owner questionnaire: the **only** allowed source of personal facts |
| `docs/` | Engineering documentation (requirements, design, tests, AI log, deployment) |

## 3. Commands (run in `site/`)

```bash
npm install          # install dependencies
npm run dev          # dev server on http://localhost:4321
npm run build        # static build into dist/
npm run check        # astro check (types and templates)
npm run validate     # html-validate on dist/
npm run links        # broken internal link check on dist/
```

Before you report a change as done, `npm run build` must succeed with no errors.

## 4. Conventions

- **No hardcoded human-language text in components.** Every visible string, `alt` text, `aria-label`,
  `<title>` and meta description comes from the i18n or content JSON. If you add a key, add it to **all
  three** language files.
- **Identical slugs in every language:** `/kk/projects/`, `/ru/projects/`, `/en/projects/`. The language
  switcher must keep the visitor on the same page.
- **CSS:** use the tokens in `site/src/styles/global.css` (`--bg #0E0F12`, `--surface #17191E`,
  `--border #2A2E36`, `--text #F2F3F5`, `--muted #A0A6B1`, `--accent #C6F432`, `--on-accent #0E0F12`).
  No Tailwind and no inline colour literals in components.
- **JavaScript:** vanilla, progressive enhancement. Pages must stay readable and navigable without JS.
  Animations respect `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, one `<h1>` per page, skip link, visible focus, contrast ≥ 4.5:1,
  touch targets ≥ 44 px, labels for every input, errors linked with `aria-describedby`.
- **PHP:** `declare(strict_types=1)`, PDO with prepared statements, server-side validation, JSON responses
  with error codes (the client maps codes to translated messages). Never echo user input back unescaped.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`). Each commit
  message mentions the requirement IDs it addresses when relevant, e.g. `feat(i18n): language switcher keeps current page (FR-02, AC-03)`.

## 5. Privacy and honesty rules (hard rules)

- **Never invent facts** about the owner: no made-up schools, grades, awards, dates, employers or
  links. If a fact is missing from `content/about-me.md`, use a `TODO:` placeholder and report it.
- Never publish phone numbers, home address, date of birth, grades or GPA, document scans, the student
  ID (except where it appears in the hosting subdomain) or photos of other people without written
  permission.
- Never commit secrets. `site/public/api/config.php` is git-ignored; only `config.example.php` is committed.
- No third-party trackers, cookies, CDNs or embedded widgets.

## 6. Acceptance criteria and definition of done

Every change must keep all acceptance criteria AC-01…AC-13 in `docs/01_requirements.md` passing. A
change is done when:

1. `npm run build` succeeds, and `npm run validate` and `npm run links` report no errors.
2. All three language files contain the new or changed keys, and no `TODO:` placeholder remains in
   release builds.
3. The affected tests in `docs/05_testing.md` are executed and their results recorded.
4. The AI exchange that produced the change is logged in `docs/04_ai_workflow.md`.
