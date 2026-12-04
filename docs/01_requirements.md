# T1. Requirements baseline and Agile plan

Project: **Mierco — personal website of Mansur Murat**
Course: Software Engineering, TSIS #01 (KBTU). Baseline version: 1.0, 2026-12-02.

I wrote this baseline **before generating any code**. Every later artefact (design, code, tests, review,
deployment) refers back to the IDs defined here.

---

## 1. Target audience

| ID | Audience | What they need |
|---|---|---|
| A1 | KBTU teacher and teaching assistants | Check that the required content, the three languages and the engineering evidence are present |
| A2 | Internship recruiters and team leads | Understand my study focus and skills quickly, with evidence (projects) |
| A3 | Classmates and potential collaborators | Learn about my projects and how to contact me |
| A4 | Visitors who prefer Kazakh, Russian or English | Read everything in their language on desktop or phone |

## 2. User goals

| ID | Goal |
|---|---|
| G1 | Understand within about 10 seconds on the home page who I am, where I study and what I focus on |
| G2 | Verify my education: KBTU, major, previous high school, completed subjects |
| G3 | See evidence of skills: projects, with the *Mierco Clips* case study as the main one |
| G4 | Learn about my interests, achievements, extracurricular activities and future plans |
| G5 | Contact me safely without me exposing private data |
| G6 | Switch language on any page without getting lost |

## 3. Scope

**In scope**

- A static multi-page website in three languages (kk, ru, en) with identical structure.
- Pages: Home (intro + future plans), Education (KBTU, school, completed subjects), Projects, Activities
  (hobbies, achievements, extracurricular), Contact (links, form, privacy statement), and a 404 page.
- A contact form with client-side and server-side validation (PHP + MySQL on InfinityFree).
- Responsive layout (phone, tablet, desktop), subtle animations that respect reduced motion.
- Deployment on InfinityFree with a free subdomain over HTTPS.

**Exclusions (explicitly out of scope)**

| ID | Excluded item | Reason |
|---|---|---|
| X1 | Login or authentication, private photo area | Optional in the brief. A cosmetic login earns no credit and real auth adds risk; nothing private is published |
| X2 | Blog, CMS, comments | Not required; increases attack surface |
| X3 | Analytics, tracking cookies, third-party widgets | Privacy (NFR-04) |
| X4 | The real clip-cutting service | Shown only as a case study; the service is a separate future project |
| X5 | Email notifications from the form | The InfinityFree free plan does not provide reliable outgoing mail (to verify, see `prompts/04`) |
| X6 | Paid domain or hosting | Forbidden by the brief |

## 4. Constraints

| ID | Constraint |
|---|---|
| C1 | InfinityFree free hosting: Apache, PHP, MySQL, `.htaccess`; **no Node.js at runtime**, so the site is built locally and uploaded as static files |
| C2 | Free InfinityFree subdomain (planned `24b031905.freedev.app`) with HTTPS; no purchases |
| C3 | Deadline 2026-12-06 23:59:59; individual work; I must be able to explain every line |
| C4 | Truthful content only; private identifiers, address, phone, grades and documents are never published |
| C5 | UTF-8 and correct rendering of the Kazakh letters ә ғ қ ң ө ұ ү һ і |
| C6 | Free tiers of AI tools only; no paid subscriptions |

## 5. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Hosting limitations: SSL issuance delay, the anti-bot JS challenge blocks automated tools, mail disabled | Medium | Medium | Verify limits early (Perplexity, with sources); deploy a prototype at Checkpoint 3; test in a real browser |
| R2 | Poor Kazakh translation | Medium | High | Write and review it myself, cross-check with Gemini, and ask a Kazakh-speaking person in the user test |
| R3 | AI invents facts or uses placeholders | High | High | Personal facts only from `content/about-me.md`; `TODO:` markers; grep for `TODO` before release |
| R4 | Oversharing personal data | Medium | High | Data classification (T2); review before every deploy |
| R5 | Not enough time | Medium | High | Two short iterations, MoSCoW backlog, Must items first |
| R6 | AI tool limits (free tokens, rate limits) stop the work | Medium | Low | One context-rich prompt per task; all code lives in the local repository, so any tool can continue |
| R7 | Broken paths on Apache (trailing slashes, 404) | Medium | Medium | `trailingSlash: 'always'`, directory build format, link check on `dist/` and on the deployed site |
| R8 | Spam or abuse through the contact form | Medium | Medium | Honeypot, time trap, rate limit, server-side validation, prepared statements |

---

## 6. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The Home page shows my name, a short introduction, my KBTU program and a clearly visible language selector | Must |
| FR-02 | On every page the visitor can switch between Kazakh, Russian and English and lands on the **same** page in the chosen language | Must |
| FR-03 | The Education page shows KBTU, my major and year of study, and my previous high school | Must |
| FR-04 | The Education page lists completed subjects (learning portfolio) with an accurate short description for each | Must |
| FR-05 | The Activities page shows hobbies, achievements and extracurricular activities | Must |
| FR-06 | The Projects page shows projects with title, my role, technologies, status, description and links only when safe to publish; it includes the *Mierco Clips* case study with design mockups | Must |
| FR-07 | Future study or career plans are presented (Home page section) | Must |
| FR-08 | The Contact page provides professional links and a contact form (name, email, message) with client-side and server-side validation and translated validation, success and error messages | Must |
| FR-09 | The Contact page includes a short privacy statement in each language (what is collected, why, how long it is kept, no tracking) | Must |
| FR-10 | A custom 404 page in three languages offers links back to the home pages | Should |
| FR-11 | Every page has the same header (logo, navigation, language switcher) and footer; the current page is indicated in the navigation | Must |
| FR-12 | The root URL `/` sends the visitor to the preferred language (saved choice → browser language → English) and also offers plain links to all three versions | Should |
| FR-13 | Contact messages are stored on the server (MySQL) and deleted after at most 90 days | Should |

## 7. Non-functional requirements

| ID | Category | Requirement and measure |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling from 320 px to 1920 px width; checked at 375, 768 and 1280 px; navigation collapses into a menu button below 900 px |
| NFR-02 | Usability | Any main page is reachable in ≤ 2 clicks from any other page; language switch in ≤ 1 click on desktop and ≤ 2 taps on mobile; consistent terminology across languages |
| NFR-03 | Accessibility | Target WCAG 2.2 AA: semantic landmarks, one `h1` per page, skip link, visible focus, text contrast ≥ 4.5:1, keyboard-operable controls, `alt` text, correct `lang`; automated axe/Lighthouse scan shows 0 serious or critical issues; Lighthouse Accessibility ≥ 95 |
| NFR-04 | Privacy | No third-party requests, trackers or cookies; fonts self-hosted; no private identifiers published; the form stores only name, email, message, language and a salted hash of the IP address (for the rate limit), kept ≤ 90 days |
| NFR-05 | Security | HTTPS enforced by redirect; server-side validation and prepared statements; secrets outside the repository; security headers (CSP, X-Content-Type-Options, Referrer-Policy); honeypot and rate limit on the form; graceful failure messages without stack traces |
| NFR-06 | Performance | Lighthouse Performance ≥ 90 (mobile) on the Home page; each page ≤ 1 MB transferred; images lazy-loaded with explicit dimensions |
| NFR-07 | Maintainability | Content separated from presentation (JSON per language); reusable components; README.md and AGENTS.md describe commands and conventions; HTML validation and link check scripts; meaningful commits |
| NFR-08 | Compatibility | Works in the latest two versions of Chrome, Firefox, Edge and Safari (iOS), plus Chrome on Android |
| NFR-09 | Internationalisation | UTF-8 everywhere; `<html lang>` set to `kk`, `ru` or `en`; translated `<title>`, meta description and navigation; `hreflang` alternates; Kazakh letters render correctly on the deployed site |
| NFR-10 | Dependability | Source is backed up in a remote Git repository; a release tag is created for the submitted version; the form shows a friendly message and an alternative contact link if the server fails |

---

## 8. User stories and acceptance criteria

**US-01.** As a **KBTU teacher**, I want to see the student's program and education immediately, so that I
can verify the required content.

- **AC-01.** *Given* I open `/en/`, *when* the page loads, *then* I see the name, the KBTU program and a link
  to the Education page without scrolling on a 1280×800 screen.
- **AC-02.** *Given* I open the Education page in any language, *when* I read it, *then* KBTU, the major,
  the year of study, the previous high school and at least one completed subject with a description are
  shown.

**US-02.** As a **Kazakh-speaking visitor**, I want to switch to Kazakh from any page, so that I can read in
my language without losing my place.

- **AC-03.** *Given* I am on `/en/projects/`, *when* I choose "ҚАЗ", *then* `/kk/projects/` opens, its
  `<html lang>` is `kk`, and the navigation, title and buttons are in Kazakh.
- **AC-04.** *Given* I am on any page on desktop or mobile, *when* I look for the language selector, *then*
  it is in the header on desktop and inside the menu on mobile, reachable with one tap after opening the
  menu.

**US-03.** As a **recruiter using a phone**, I want a readable mobile layout, so that I can review the
profile between meetings.

- **AC-05.** *Given* a 375 px wide viewport, *when* I open any page, *then* there is no horizontal
  scrolling, body text is at least 16 px and the navigation is behind a menu button with
  `aria-expanded`.

**US-04.** As a **visitor interested in skills**, I want project descriptions with safe links, so that I can
judge my practical experience.

- **AC-06.** *Given* the Projects page, *when* I view a project card, *then* it shows the title, my role,
  technologies (when known) and status; external links have `rel="noopener noreferrer"`; *Mierco Clips* shows mockup
  images with meaningful alt text.

**US-05.** As a **visitor who wants to get in touch**, I want a contact form that tells me what is wrong,
so that I can reach Mansur without his private phone or email.

- **AC-07.** *Given* the contact form, *when* I submit it with an empty name, an invalid email or a message
  shorter than 10 characters, *then* nothing is sent and a translated error appears next to each invalid
  field and is announced to screen readers.
- **AC-08.** *Given* valid input, *when* I submit, *then* the server validates and stores the message and I
  see a translated success message; *given* a server or network failure, *then* I see a translated error
  message and an alternative contact link.

**US-06.** As a **keyboard or screen-reader user**, I want accessible navigation, so that I can use the site
without a mouse.

- **AC-09.** *Given* keyboard-only use, *when* I press Tab from the top of any page, *then* the first stop is
  a "Skip to content" link, every interactive element is reachable in a logical order, and focus is
  always visible.
- **AC-10.** *Given* a screen reader, *when* I browse, *then* every page has a unique translated `<title>`,
  images have meaningful `alt` text (decorative images have empty `alt`), and the current page is marked
  with `aria-current="page"`.

**US-07.** As a **privacy-conscious visitor**, I want to know what happens with the data I submit, so that I
can decide whether to use the form.

- **AC-11.** *Given* the Contact page in any language, *when* I read the privacy statement, *then* it names
  the collected fields, the purpose, the retention period (90 days) and states that there is no tracking.

**US-08.** As a **visitor who followed a broken link**, I want a helpful error page, so that I can continue
browsing.

- **AC-12.** *Given* a URL that does not exist, *when* the server responds, *then* a 404 page with the Mierco
  header and links to the three home pages is shown and the HTTP status is 404.

**US-09.** As the **site owner**, I want content stored separately from layout, so that I can update texts
safely in each language.

- **AC-13.** *Given* the content files, *when* I change a string in `ru.json` and rebuild, *then* only the
  Russian pages change and no component file needs to be edited.

### Requirements coverage

| User story | Requirements | Acceptance criteria |
|---|---|---|
| US-01 | FR-01, FR-03, FR-04, FR-07 | AC-01, AC-02 |
| US-02 | FR-02, FR-11, FR-12, NFR-09 | AC-03, AC-04 |
| US-03 | NFR-01, NFR-02, NFR-08 | AC-05 |
| US-04 | FR-05, FR-06 | AC-06 |
| US-05 | FR-08, FR-13, NFR-05, NFR-10 | AC-07, AC-08 |
| US-06 | NFR-03, FR-11 | AC-09, AC-10 |
| US-07 | FR-09, NFR-04 | AC-11 |
| US-08 | FR-10 | AC-12 |
| US-09 | NFR-07 | AC-13 |

---

## 9. Prioritised product backlog

Priority uses MoSCoW. Estimates: S < 1 h, M 1–3 h, L > 3 h.

| ID | Backlog item | Covers | Priority | Est. | Iteration | Status |
|---|---|---|---|---|---|---|
| B-01 | Requirements baseline, risks, backlog | T1 | Must | M | 1 | Done |
| B-02 | Content inventory, data classification, ethics assessment, questionnaire | T2, FR-03…07 | Must | M | 1 | Done |
| B-03 | Sitemap, wireframes, UML, architecture, design decisions | T3 | Must | M | 1 | Done |
| B-04 | First version generated with an AI coding assistant (Claude Code) from the requirements and design | T4 | Must | M | 1 | Done (v0.1.0, commit `921e181`) |
| B-05 | Review and refactor the first version: components, i18n JSON, tokens, remove unused code | NFR-07, AC-13 | Must | L | 1 | Done |
| B-06 | Fill real content in three languages from the questionnaire | FR-01…07, T5 | Must | L | 1 | Done |
| B-07 | Language switcher keeps the current page; root redirect; hreflang | FR-02, FR-12, AC-03, AC-04 | Must | M | 1 | Done (v0.1.0) |
| B-08 | Responsive header with accessible mobile menu | FR-11, NFR-01, AC-05 | Must | M | 1 | Done (v0.1.0) |
| B-09 | Deploy the prototype to InfinityFree (HTTPS) | T8, Checkpoint 3 | Must | M | 1 | Done (release log, docs/06) |
| B-10 | Contact form: client validation and translated messages | FR-08, AC-07 | Must | M | 1 (moved from 2) | Done (v0.1.0) |
| B-11 | `contact.php` + MySQL: server validation, honeypot, rate limit, retention | FR-08, FR-13, NFR-05, AC-08 | Must | L | 2 | Implemented (v0.2.0); server tests TC-10…TC-12 run on the hosting |
| B-12 | `.htaccess`: HTTPS redirect, security headers, 404 | NFR-05, FR-10, AC-12 | Must | S | 2 | Implemented; verified on the hosting by TC-13, TC-18 |
| B-13 | Accessibility pass (axe, keyboard walkthrough, contrast) | NFR-03, AC-09, AC-10 | Must | M | 2 | Done (axe, keyboard, Lighthouse) |
| B-14 | Translation review (self, Gemini, native-speaker check) | T5, NFR-09 | Must | M | 2 | Self-review and Gemini done; a Kazakh reader still has to confirm |
| B-15 | Execute ≥ 12 tests, traceability matrix, user test with another person | T6 | Must | L | 2 | Tests and matrix done; user test still open |
| B-16 | Agentic review (ChatGPT + Claude Code) and decision log | T7 | Must | M | 2 | Done |
| B-17 | Performance pass (image sizes, font subsetting) | NFR-06 | Should | S | 2 | Done (Lighthouse performance 99–100) |
| B-18 | Reveal animations with reduced-motion support | Brief "Enhancements" | Could | S | 1 (moved from 2) | Done (v0.1.0) |
| B-19 | Final deployment, release tag, screenshots, reflection, report PDFs | T8 | Must | L | 2 | In progress: deployed, screenshots and PDFs made; reflection and form database still open |
| B-20 | Light theme toggle | — | Won't (this release) | M | — | Not planned |

## 10. Iteration plan

| Iteration | Dates | Goal | Backlog items | Ends with |
|---|---|---|---|---|
| 1 | 2026-12-02 → 2026-12-04 | A working three-language prototype with real content, deployed | B-01…B-09 | Checkpoints 1–3: requirements, design, prototype review |
| 2 | 2026-12-04 → 2026-12-06 | Quality and launch: form, security, accessibility, tests, review, final release | B-10…B-19 | Checkpoints 4–5: quality and launch review; submission on 2026-12-06 |

## 11. Supervision checkpoints and change log

I fill in the feedback column after each meeting with the teacher; each change gets a backlog or
requirement ID.

| Checkpoint | Date | Topic | Teacher feedback | What I changed after it |
|---|---|---|---|---|
| CP-01 | | Requirements approval: scope, public/private content, stories, criteria, backlog | | |
| CP-02 | | Design approval: sitemap, wireframes, UML, architecture, multilingual plan | | |
| CP-03 | | Prototype review: first deployed or local version, repository structure, risks | | |
| CP-04 | | Quality review: traceability, executed tests, defects, agentic review, corrections | | |
| CP-05 | | Launch review: public URL, final evidence, reflection, demonstration | | |

### Baseline change history

| Version | Date | Change | Reason |
|---|---|---|---|
| 1.0 | 2026-12-02 | Initial baseline | — |
| 1.1 | 2026-12-02 | The first version is generated with Claude Code instead of Bolt.new (B-04) | My decision: avoid free-token limits and keep the whole workflow in one repository with full history; Bolt.new is not used |
| 1.1 | 2026-12-02 | NFR-01: the mobile menu breakpoint is 900 px instead of 768 px | Five navigation links plus the language switcher do not fit in one row between 768 and 900 px (found while checking v0.1.0) |
| 1.1 | 2026-12-02 | B-10 (client validation) and B-18 (animations) moved to iteration 1 | They were delivered with the first version |
| 1.2 | 2026-12-04 | AC-06: technologies are shown when known | Two older projects have no recorded technologies, and inventing them is not allowed (ChatGPT REQ-02) |
| 1.2 | 2026-12-04 | Privacy text names the hosting cookie and the real deletion rule | Findings from Perplexity and ChatGPT |
