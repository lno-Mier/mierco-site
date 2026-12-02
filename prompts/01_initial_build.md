# Prompt 01: Bolt.new, first version (T4)

**Where:** https://bolt.new (sign in, free plan). Start a **new project** and paste everything between the
markers as the **first message**. Don't add anything else, so the prompt stays exact.

**After Bolt finishes:**

1. Check the preview: the pages `/en/`, `/kk/projects/` and `/ru/contact/` should open.
2. Copy Bolt's whole chat answer into `ai-evidence/01_bolt_initial_build.md`.
3. Download the project (**Download** / *Export → Download*) and unpack it into the `site/` folder of the
   repository.
4. Tell Claude Code: "Bolt v1 is in site/". Claude Code commits it as the first usable output, then reviews
   and refactors it.

If Bolt runs out of free tokens before it finishes, don't buy anything. Download what exists; Claude Code
completes it locally, and that is recorded as a problem in the AI log.

---8<--- COPY FROM HERE ---8<---

You are building the FIRST VERSION of my personal website. Follow the requirements exactly. Do not invent any facts about me.

## Context
- Owner: Mansur Murat, student at KBTU (Kazakh-British Technical University), Almaty, Kazakhstan. Nickname and personal brand: "Mierco".
- Purpose: KBTU Software Engineering assignment "Vibe-coded personal website" (TSIS #01). Audience: teachers, recruiters, classmates.
- Hosting: InfinityFree free shared hosting (Apache + PHP 8, NO Node.js at runtime). The site must be fully static after `npm run build`; I upload `dist/` through the File Manager.

## Tech stack (must follow)
- Astro (latest stable), `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`. TypeScript is fine. NO React/Vue/Svelte, NO Tailwind, NO UI kits.
- Plain CSS with custom properties in `src/styles/global.css`, plus scoped `<style>` in components.
- Fonts self-hosted via npm: `@fontsource-variable/nunito` for all text, `@fontsource/fredoka` (weight 600) only for the logo. NO Google Fonts CDN, NO analytics, NO external scripts or images.
- Minimal vanilla JS only for: the mobile menu, remembering the language in localStorage, contact-form client validation, small reveal-on-scroll animations (disabled when `prefers-reduced-motion: reduce`).

## Languages and routing
- Three complete languages: Kazakh (`kk`), Russian (`ru`), English (`en`).
- Routes: `src/pages/[lang]/index.astro`, `education.astro`, `projects.astro`, `activities.astro`, `contact.astro` with `getStaticPaths()` for kk/ru/en → URLs `/kk/`, `/kk/education/`, `/ru/projects/`, `/en/contact/`, etc. Slugs are identical (English) in all languages.
- `src/pages/index.astro` (root `/`): an inline script picks the language from `localStorage.lang`, else `navigator.languages` (kk → ru → en, default en), and calls `location.replace('/xx/')`. Without JS it shows three plain links.
- `src/pages/404.astro`: a friendly page with links to `/kk/`, `/ru/`, `/en/` (text in all three languages).
- Every page: `<html lang="kk|ru|en">`, `<meta charset="utf-8">`, translated `<title>` ("Page — Mansur Murat") and meta description, `<link rel="alternate" hreflang="kk|ru|en|x-default">`.
- Header language switcher on every page linking to the SAME page in the other languages (e.g. `/en/projects/` → `/kk/projects/`). Labels "ҚАЗ", "РУС", "ENG"; `aria-label` with the full name ("Қазақ тілі", "Русский", "English"); `hreflang` and `lang` on each link; `aria-current="true"` on the active language; clicking saves the language in localStorage.
- ALL UI strings (nav, buttons, labels, validation messages, footer, skip link, 404, metadata) live in `src/i18n/kk.json`, `ru.json`, `en.json`. ALL page content lives in `src/content/kk.json`, `ru.json`, `en.json`. Components must contain NO hardcoded human-language text. Provide `src/i18n/utils.ts` with `t(lang, key)`, `getLangFromUrl(url)`, `localizedPath(path, lang)`.
- Content values must be clearly marked placeholders such as "TODO: one-line introduction" — do NOT invent schools, majors, subjects, grades, awards, dates or links. Exception: use the real texts I give below for the Mierco Clips project.

## Pages
1. Home: hero (name "Mansur Murat", small label "Mierco", one-line intro, KBTU program line, buttons "Projects" and "Contact"), a "Now" section (3 cards), a "Future plans" section (study / career).
2. Education: KBTU block (school/faculty, major, year), previous high school block, "Completed subjects" grouped by semester (subject name + 1–2 sentence description). No grades.
3. Projects: cards with title, my role, technologies (chips), status badge, description, optional external link (`rel="noopener noreferrer"`, `target="_blank"` with a visually-hidden "opens in a new tab" text). First card is a case study:
   - EN title "Mierco Clips — short-video cutter (concept)". Description: "A Telegram bot and mini app concept that turns long YouTube or Twitch videos into vertical clips for TikTok, Reels and Shorts. It finds the best moments with speech recognition and an LLM, then crops to 9:16 and adds subtitles." Role: "Idea, product design, architecture". Tech: yt-dlp, ffmpeg, Whisper, LLM, Python, aiogram, Telegram Mini Apps. Status: "Concept / design".
   - Show a gallery of 5 phone screenshots from `public/images/mierco/` named `01-home.webp` … `05-result.webp` (use simple grey placeholder boxes with the same aspect ratio 390×844 if the files are missing). Alt texts come from content JSON.
   - Translate this case study into Russian and Kazakh in the content JSON.
4. Activities: three groups of cards: hobbies, achievements, extracurricular activities (placeholders).
5. Contact: professional links (GitHub, LinkedIn, Telegram — placeholder URLs `#`), a contact form and a short privacy statement.
   - Form fields: name (required, 2–100 chars), email (required, valid), message (required, 10–2000 chars), hidden honeypot input `website` (visually hidden, `tabindex="-1"`, `autocomplete="off"`), hidden `started_at` timestamp.
   - Client validation on submit: show translated error text under each invalid field (`aria-describedby`, `aria-invalid="true"`), focus the first invalid field, nothing is sent while invalid.
   - Valid: `fetch('/api/contact.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({...fields, lang}) })`. Map the JSON response `{ok:true}` or `{ok:false, error:"code"}` to translated messages (codes: validation, rate_limited, spam, server, not_implemented). Show the result in a status region with `role="status"` / `aria-live="polite"`. On network error show a translated failure message plus the Telegram link as an alternative.
   - Create `public/api/contact.php` that only returns HTTP 501 with `{"ok":false,"error":"not_implemented"}` and `Content-Type: application/json` — I will implement it later.
   - Privacy statement (EN source; translate to RU and KK): "This website does not use cookies, analytics or tracking. If you send a message through the contact form, I receive your name, email address, message and the language of the page. I use them only to reply to you. Messages are stored on my hosting provider's database (InfinityFree) and deleted after 90 days at the latest. You can ask me to delete your message earlier. Your language choice is saved only in your own browser."

## Design — brand "Mierco"
- Dark theme tokens: `--bg:#0E0F12; --surface:#17191E; --surface-2:#1F2228; --border:#2A2E36; --text:#F2F3F5; --muted:#A0A6B1; --accent:#C6F432; --on-accent:#0E0F12; --danger:#FF8A80`. Radius 16–18px, 8px spacing grid, content max-width 1100px, base font size 17px, line-height 1.6.
- Logo component `src/components/Logo.astro`: the text "mierc" in Fredoka 600 followed by an inline SVG circle with a play triangle that replaces the letter "o". The whole wordmark is sliced diagonally: render two stacked copies; top copy colour `--text` with `clip-path: polygon(0 0,100% 0,100% 50%,0 68%)`; bottom copy colour `--accent`, `clip-path: polygon(0 calc(68% + 2px),100% calc(50% + 2px),100% 100%,0 100%)`, `transform: translate(3px,1px)`, `aria-hidden="true"`. The circle inside each copy uses the same colour as its copy, the triangle is `--bg`. The logo is a link to the current language home with `aria-label="Mierco — home"` (translated).
- Favicon: save exactly this as `public/favicon.svg`:
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="20" fill="#C6F432"/><g transform="translate(14.5 15)"><path d="M0.666 29.614A24 24 0 1 1 47.536 19.302Z" fill="#0E0F12"/><path d="M19 14.5L31.984 22.723L19 25.58Z" fill="#C6F432"/><g transform="translate(3 2)"><path d="M47.933 22.215A24 24 0 0 1 1.527 32.424Z" fill="#0E0F12"/><path d="M19 28.58L30.903 25.961L19 33.5Z" fill="#C6F432"/></g></g></svg>
- Header (sticky, `--surface` with bottom border): logo left, navigation (Home, Education, Projects, Activities, Contact) with `aria-current="page"` on the current page, language switcher right. Below 768px: a 44×44 menu button (`aria-expanded`, `aria-controls`) toggles a full-width panel with the nav links and the language switcher; Esc closes it and returns focus to the button.
- Primary buttons: `--accent` background, `--on-accent` text, 48px high. Secondary buttons: 1px `--border` outline.
- Cards: `--surface` background, 1px `--border`, radius 18px, 20–24px padding.
- Footer: "© 2026 Mansur Murat (Mierco)", professional links, link to the privacy statement on the contact page.

## Accessibility and quality (acceptance criteria)
- Landmarks header/nav/main/footer, exactly one `<h1>` per page, translated "Skip to content" link as the first focusable element, visible `:focus-visible` outline (2px `--accent`, offset 3px).
- Contrast ≥ 4.5:1 for all text, touch targets ≥ 44px, every input has a `<label>`, images have `alt` from content JSON, `width`/`height` set and `loading="lazy"` below the fold.
- No horizontal scroll at 320px; check 375px, 768px and 1280px.
- No console errors. `npm run build` must succeed.
- Add npm scripts: `dev`, `build`, `preview`, `check` (astro check).

## Deliverables
- The complete Astro project as described, runnable with `npm install && npm run dev`.
- A short README section listing the folder structure.
- At the end, summarise what you built and list anything you could not complete or any assumption you made.

---8<--- COPY TO HERE ---8<---
