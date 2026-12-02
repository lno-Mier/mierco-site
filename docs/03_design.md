# T3. Software design and UML

Version 1.0, 2026-12-02. Traces to `docs/01_requirements.md`.

---

## 1. Sitemap

Source: `docs/diagrams/sitemap.mmd` (Mermaid).

```mermaid
flowchart TD
  R["/ — language chooser"] --> H
  subgraph LANG["Same structure for /kk/, /ru/ and /en/"]
    H["/{lang}/ — Home"] --- E["/{lang}/education/"]
    H --- P["/{lang}/projects/"]
    H --- A["/{lang}/activities/"]
    H --- C["/{lang}/contact/"]
  end
  C -. POST JSON .-> API["/api/contact.php → MySQL"]
  X["unknown URL"] --> N["404 page"]
```

| Page | Path (same slug in every language) | Content | Requirements |
|---|---|---|---|
| Language chooser | `/` | Redirect to saved or browser language, plus three plain links | FR-12 |
| Home | `/{lang}/` | Name, intro, KBTU program, "Now", future plans | FR-01, FR-07 |
| Education | `/{lang}/education/` | KBTU (school, major, year), previous high school, completed subjects | FR-03, FR-04 |
| Projects | `/{lang}/projects/` | *Mierco Clips* case study with mockups, other projects | FR-06 |
| Activities | `/{lang}/activities/` | Hobbies, achievements, extracurricular activities | FR-05 |
| Contact | `/{lang}/contact/` | Professional links, contact form, privacy statement | FR-08, FR-09 |
| Not found | any unknown URL | Error message, links to the three home pages | FR-10 |

That makes 5 pages × 3 languages, plus the chooser and the 404 page: 17 HTML documents.

## 2. Low-fidelity wireframes

| File | Shows |
|---|---|
| `docs/wireframes/desktop-home.svg` | Home on desktop (1280 px): header with navigation and language switcher, hero, "Now" cards, future plans, footer |
| `docs/wireframes/mobile.svg` | Mobile (390 px): Home, the open menu with the language switcher, Contact with a validation error |

Inner pages reuse the same header, footer and section and card blocks. Education uses a list grouped by
semester, Projects and Activities use card grids (3 columns on desktop, 1 on mobile).

## 3. Architecture

The site is a **static site generated at build time**, plus **one small PHP endpoint**. Source:
`docs/diagrams/components.puml` (PlantUML component diagram).

```
 Build time (my PC)                                   Runtime (InfinityFree)
 ┌───────────────────────────────┐   upload dist/    ┌──────────────────────────────────────────┐
 │ content/*.json + i18n/*.json  │  (File Manager /  │ Apache + .htaccess (HTTPS, headers, 404) │
 │ Astro components + pages      │ ───── FTP) ─────▶ │ static HTML/CSS/JS/fonts/images          │
 │ npm run build → site/dist/    │                   │ api/contact.php ──PDO──▶ MySQL           │
 └───────────────────────────────┘                   └──────────────────────────────────────────┘
```

- **Why static.** InfinityFree runs Apache and PHP but no Node.js. Pre-rendered HTML is fast, works without
  JavaScript, and is the safest kind of hosting.
- **Why one PHP endpoint.** The contact form needs a server. PHP is available on the host, so no third-party
  form service is required (see DD-03).

### 3.1 Component structure

| Component | Responsibility | Used by |
|---|---|---|
| `layouts/BaseLayout.astro` | `<html lang>`, `<head>` metadata (translated title and description), canonical and hreflang alternates, favicon, skip link, header, footer, `<main id="main">` | the 15 language pages |
| `layouts/MinimalLayout.astro` | Language-neutral shell (logo only) | root chooser `/`, 404 |
| `components/Header.astro` | Logo, primary navigation with `aria-current="page"`, language switcher, mobile menu button and panel | BaseLayout |
| `components/Logo.astro` | Sliced "mierc▶" wordmark (two copies in one grid cell, clip-path), link to the current language home | Header, chooser, 404 |
| `components/LanguageSwitcher.astro` | Links to the same page in `kk`, `ru`, `en`; `hreflang`, `lang` and `aria-label` per link; `aria-current` on the active one | Header |
| `components/Footer.astro` | Copyright, professional links, link to the privacy statement | BaseLayout |
| `components/SubjectList.astro` | Completed subjects grouped by semester | Education |
| `components/ProjectCard.astro` | Title, status, role, technologies, description, highlights, gallery, safe link | Projects |
| `components/ContactForm.astro` + `public/js/contact-form.js` | Form markup, client validation, fetch to the API, translated messages, `aria-live` status | Contact |
| Shared CSS classes in `styles/global.css` | `.card`, `.grid`, `.section`, `.btn`, `.chip`, `.badge`, `dl.facts`: shared layout blocks | all pages |
| `public/js/site.js`, `public/js/lang-redirect.js` | Mobile menu, saving the language choice, reveal-on-scroll; root redirect (plain external scripts, see DD-07) | BaseLayout, root page |
| `i18n/utils.ts` | `ui(lang)`, `data(lang)`, `fill()`, `localizedPath(lang, page)`, `pageTitle()`, `getLangFromUrl()`, list of languages and pages | all components |
| `scripts/check-i18n.mjs` (build-time check) | Same keys in all languages; `lang`, titles, one `h1`, hreflang in `dist/`; `TODO` check for release | `npm run check:i18n` |
| `public/api/contact.php` | Server validation, anti-spam, rate limit, insert, retention cleanup, JSON responses; translated HTML reply for browsers without JavaScript | ContactForm |
| `pages/api/contact-messages.json.ts` | Build-time endpoint: writes the translated result messages to `dist/api/contact-messages.json` for `contact.php` (no duplicated texts) | contact.php |
| `public/.htaccess`, `public/api/.htaccess` | HTTPS redirect, security headers and CSP, 404 page, caching; blocks direct access to `config*.php` | Apache |
| `server/config.example.php`, `server/schema.mysql.sql` | Template for the server-only `config.php`; table definition (not deployed) | deployment |

### 3.2 Navigation

- The header is the same on every page: the logo leads to `/{lang}/`, there are five links, and the current
  page has `aria-current="page"`.
- Below 900 px the links and the language switcher move into a disclosure panel opened by a menu button
  (`aria-expanded`, `aria-controls`). Esc closes it and focus returns to the button.
- Every main page is one click away from any other (NFR-02). The footer repeats the professional links and
  the privacy link.
- The first focusable element is a translated "Skip to content" link (AC-09).

### 3.3 Language-switching mechanism

1. **Path prefix per language**, with identical English slugs: `/kk/projects/`, `/ru/projects/`,
   `/en/projects/`. Astro generates all three from one template (`src/pages/[lang]/projects.astro` with
   `getStaticPaths()` returning `kk`, `ru`, `en`).
2. **Switcher links** are computed at build time: `localizedPath(currentPath, targetLang)` replaces the first
   path segment. Each link carries `hreflang` and `lang` and has a full language name as its
   `aria-label` (e.g. "Қазақ тілі", "Русский", "English"). The visitor stays on the same page (AC-03).
3. **`<html lang>`** is `kk`, `ru` or `en`. `<title>` and meta description come from the language files.
   `<link rel="alternate" hreflang="…">` points to the three versions plus `x-default` (`/en/`).
4. **Root `/`**: a small inline script reads `localStorage.lang`, then `navigator.languages`
   (`kk` → `ru` → `en`), and calls `location.replace()`. Without JavaScript the page shows three plain
   links. Choosing a language in the switcher stores it in `localStorage` (no cookies).
5. **All visible strings** come from `src/i18n/{lang}.json` (UI) and `src/data/{lang}.json` (content). A
   build-time check fails if a key is missing in any language (prevents half-translated pages).

### 3.4 Storage approach

| Data | Where | Why |
|---|---|---|
| Page content and UI strings | JSON files in Git (`src/data`, `src/i18n`) | Version history, review through diffs, content kept apart from presentation (AC-13) |
| Images | `public/images/…`, optimised WebP with explicit width and height | Static, cacheable |
| Language preference | Visitor's `localStorage` (`lang`) | No cookies, no personal data |
| Contact messages | MySQL table `contact_messages` on InfinityFree | The only runtime data: name, email, message, page language and a salted SHA-256 hash of the IP (rate limit only, the IP itself is never stored); deleted after 90 days |
| DB credentials | `htdocs/api/config.php` (git-ignored, never echoed; `.htaccess` denies direct access to `config*.php`) | Secrets stay out of the repository |

```sql
CREATE TABLE contact_messages (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  created_at  DATETIME     NOT NULL,            -- written by contact.php in UTC
  lang        CHAR(2)      NOT NULL,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(254) NOT NULL,
  message     TEXT         NOT NULL,
  ip_hash     CHAR(64)     NOT NULL,       -- SHA-256(IP + secret salt), used only for rate limiting
  INDEX idx_created (created_at),
  INDEX idx_ip_time (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## 4. Behaviour: sequence diagram

Source: `docs/diagrams/sequence-language-and-contact.mmd` (Mermaid). It covers switching language on
`/en/projects/` and sending the contact form, with client validation, server validation, the rate limit,
the success path and the failure path. Use cases are in `docs/diagrams/use-cases.puml`.

## 5. Design decisions and trade-offs

| ID | Decision | Alternatives considered | Why this choice | Trade-off accepted |
|---|---|---|---|---|
| **DD-01** | **Astro static site generator** | (a) hand-written HTML copied for each language; (b) PHP templates rendered on each request | Reusable components and layouts; content separated into JSON; output is plain static HTML that Apache serves fast; one template produces 3 languages | A build step is needed and the host can't run Node, so I build locally and upload `dist/`; one more tool to learn and explain |
| **DD-02** | **Path-based language URLs** (`/kk/…`) rendered at build time | Switching text at runtime with JavaScript on one URL; `?lang=` query parameter | Correct `<html lang>` and translated `<title>` per page; works without JS; shareable links in a given language; search engines see `hreflang` | Three times as many generated pages; slugs are shared (English) rather than translated |
| **DD-03** | **Own PHP endpoint + MySQL** for the contact form | Third-party form service (Formspree); `mailto:` link only | Data stays on my host, with no third party processing visitors' data; demonstrates server-side validation and security | No email notification (host limitation), so I check messages in phpMyAdmin; I am responsible for spam protection and retention |
| **DD-04** | **Self-hosted fonts** (Fontsource: Nunito, Fredoka for the logo) | Google Fonts CDN; system fonts only | Privacy (no third-party requests, NFR-04); Nunito covers the Kazakh Cyrillic letters; visual match with the rounded logo | Slightly larger repository; subsetting needed for performance |
| **DD-05** | **No authentication** | Login with a password-protected gallery | Nothing private is published, so there is nothing to protect; avoids a cosmetic or weak login (the brief gives no credit for that) | No private photo area; future versions would need a real threat model |
| **DD-06** | **Dark theme only** (brand colours) | Light theme or a toggle | Matches the Mierco brand; less scope for the deadline | Some users prefer light themes (backlog B-20, Won't for this release) |
| **DD-07** | **Scripts as external files** in `public/js/` (`<script src defer>`) | Astro-bundled `<script>` blocks (Astro inlines them into the HTML); adding CSP hashes after every build | A strict Content-Security-Policy `script-src 'self'` blocks injected inline scripts; no build-specific hashes to maintain in `.htaccess` | The three scripts are plain JavaScript without TypeScript checking or bundling, so they are kept small and simple |

## 6. Visual design system

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0E0F12` | Page background |
| `--surface` | `#17191E` | Cards, header |
| `--surface-2` | `#1F2228` | Chips, inputs |
| `--border` | `#2A2E36` | Borders, dividers |
| `--text` | `#F2F3F5` | Main text (contrast ≈ 17:1 on `--bg`) |
| `--muted` | `#A0A6B1` | Secondary text (≈ 7.9:1 on `--bg`, 7.2:1 on `--surface`) |
| `--accent` | `#C6F432` | Primary buttons, focus ring, highlights |
| `--on-accent` | `#0E0F12` | Text on accent |
| `--danger` | `#FF8A80` | Validation errors (≈ 8:1 on `--bg`) |

- **Typography:** Nunito (variable, 400–800) for all text; base size 17 px, line height 1.6. Fredoka 600 is
  used only for the wordmark.
- **Logo:** sliced "mierc" + play-button "o" (variant B, chosen on 2026-12-01). Favicon and avatar: the sliced
  play circle (`brand/`).
- **Shape and space:** radius 16–18 px, 8 px spacing grid, content max width 1100 px.
- **Motion:** fade and slide-up on scroll (≤ 300 ms), switched off when `prefers-reduced-motion: reduce` is set.

## 7. Security design (threat model, short)

| Asset | Threat | Control |
|---|---|---|
| Visitors' messages | Injection, data leak | PDO prepared statements; messages never rendered on the site; 90-day retention |
| Hosting and DB credentials | Leak through the repository or web | `config.php` git-ignored; `.htaccess` denies `config*.php`; no credentials in the report |
| Site availability and DB size | Spam bots | Honeypot field, minimum time on the page (3 s, measured in the browser, so clock differences do not matter), rate limit (5 messages per hour per IP hash and 100 per day in total), body size limit (10 KB) |
| Visitors' transport | Eavesdropping, tampering | HTTPS with a forced redirect; HSTS after HTTPS is verified |
| Page integrity | XSS, clickjacking, MIME sniffing | Static pages with no user content; CSP `default-src 'self'`, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` |
| Error details | Information disclosure | Generic JSON error codes; `display_errors` off in the endpoint; errors logged, not shown |

## 8. Reuse and licences

| Component | Version | Use | Licence | Where |
|---|---|---|---|---|
| Astro | latest 5.x/6.x stable at build time | Static site generator (dev dependency; nothing shipped at runtime) | MIT | `site/package.json` |
| @fontsource-variable/nunito | latest | Self-hosted text font | SIL OFL 1.1 | `site/package.json` |
| @fontsource/fredoka | latest | Logo font (600 weight, Latin subset) | SIL OFL 1.1 | `site/package.json` |
| Menu and close icons | — | Own inline SVG (three lines / a cross), no icon library | — (own work) | `site/src/components/Header.astro` |
| html-validate | latest | HTML validation (dev only) | MIT | `site/package.json` |
| linkinator | latest | Link checking (dev only) | MIT | `site/package.json` |
| Mierco logo and *Mierco Clips* mockups | — | Branding and the case study | © Mansur Murat | `brand/`, `site/public/images/mierco/` |

Exact versions are recorded in `site/package-lock.json` after `npm install`. Any new dependency must be
added to this table.
