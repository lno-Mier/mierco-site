# Mierco — personal website of Mansur Murat

TSIS #01, Software Engineering (KBTU): a vibe-coded personal website in **Kazakh, Russian and English**.
The site presents my education at KBTU, my previous school, completed subjects, interests, achievements,
extracurricular activities, projects and future plans. "Mierco" is my nickname and personal brand. The main
portfolio case is *Mierco Clips*, a concept for a Telegram bot and mini app that cuts long videos into
vertical shorts.

| Item | Value |
|---|---|
| Owner | Mansur Murat (KBTU) |
| Public URL | `https://24b031905.freedev.app` *(planned InfinityFree subdomain, confirm after registration)* |
| Hosting | InfinityFree free hosting (Apache + PHP + MySQL), HTTPS |
| Status | Iteration 1: requirements and design ready, implementation next |
| Deadline | 2026-12-06 23:59:59 |

## Repository map

```
.
├── AGENTS.md                 Instructions for AI coding agents (scope, commands, conventions, acceptance criteria)
├── README.md                 This file
├── LICENSE                   MIT licence for the source code
├── brand/                    Mierco logo files (SVG)
├── content/                  Owner questionnaire: the single source of truth for personal facts
├── docs/
│   ├── 01_requirements.md    T1: audience, scope, FR/NFR, user stories, acceptance criteria, backlog, iterations
│   ├── 02_content_privacy_ethics.md  T2: content inventory, data classification, risk assessment
│   ├── 03_design.md          T3: sitemap, wireframes, architecture, i18n, storage, design decisions, reuse
│   ├── 04_ai_workflow.md     T7: AI-use record and agentic review log
│   ├── 05_testing.md         T6: test plan, traceability matrix, defects, security review
│   ├── 06_deployment.md      T8: InfinityFree deployment and launch checklist
│   ├── diagrams/             Mermaid and PlantUML sources (sitemap, sequence, components, use cases)
│   └── wireframes/           Low-fidelity wireframes for desktop and mobile (SVG)
├── prompts/                  Prompts for the AI tools (Bolt.new, Gemini, ChatGPT, Perplexity)
├── ai-evidence/              Exact prompts and complete AI responses (source for 03_AI_Evidence.pdf)
├── submission/               Files for the submission package (04_Demo.txt, etc.)
└── site/                     Astro project (created in iteration 1 from the Bolt.new first version)
```

## Tech stack

- **Astro**, static output: pages are generated at build time for `/kk/`, `/ru/` and `/en/`.
- **Plain CSS** with design tokens, plus a small amount of vanilla JavaScript.
- **Self-hosted fonts:** Nunito for text, Fredoka for the logo only. No CDNs, analytics or trackers.
- **PHP 8 endpoint** `site/public/api/contact.php` with **MySQL** for the contact form. This is the only
  server-side code.
- **Content kept apart from presentation:** `site/src/i18n/*.json` holds UI strings and
  `site/src/content/*.json` holds page content.

The reasons for each choice and their trade-offs are recorded in `docs/03_design.md`.

## Commands

All commands run inside `site/` once the project exists there.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `site/dist/`, ready to upload to InfinityFree `htdocs/` |
| `npm run preview` | Preview the production build |
| `npm run check` | Run type and template checks (`astro check`) |
| `npm run validate` | Validate the generated HTML (html-validate) |
| `npm run links` | Check for broken internal links in `dist/` |

## Workflow and AI tools

| Tool | Role |
|---|---|
| Claude Code (Claude Opus 5.5, desktop app) | Planning, requirements and design docs, refactoring, PHP endpoint, tests, debugging, internal review |
| Bolt.new | Vibe-coding platform: the first usable version, from `prompts/01_bolt_initial_build.md` |
| Gemini | Review of the Kazakh and Russian translations, bias check of the texts |
| ChatGPT | Independent agentic code review against requirements, security, accessibility and maintainability |
| Perplexity | Checking hosting constraints (InfinityFree) against cited sources |

Every meaningful exchange is saved in `ai-evidence/` and summarised in `docs/04_ai_workflow.md`.

## Licences

- Source code: MIT, see `LICENSE`.
- Personal content, photos, logo and project mockups: © 2026 Mansur Murat, all rights reserved.
- Third-party components and their licences are listed in `docs/03_design.md` (section *Reuse and licences*).
