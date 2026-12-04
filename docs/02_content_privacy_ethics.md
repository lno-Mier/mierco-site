# T2. Content, privacy and ethical review

Version 1.0, 2026-12-02. The only source of personal facts is the owner questionnaire
`content/about-me.md`. Nothing is published unless it is listed here with the classification **Public**.

---

## 1. Content inventory (three languages)

Status values: `pending` (waiting for the owner's answer), `draft` (written and checked with Gemini; my final read-through is open), `reviewed`
(checked by me), `final` (checked by me and by a second reader or tool).

| ID | Page / section | Item | KK | RU | EN | Source | Owner |
|---|---|---|---|---|---|---|---|
| CI-01 | Home | Name, one-line introduction, skills | draft | draft | draft | Questionnaire §1 (2026-12-02) | Mansur Murat |
| CI-02 | Home | KBTU program line (school, year) | draft | draft | draft | Questionnaire §2 | Mansur Murat |
| CI-03 | Home | "Now" (current focus): Unreal Engine, freelance, Mierco Clips | draft | draft | draft | Questionnaire §4, §5, §6 (combined, no new facts) | Mansur Murat |
| CI-04 | Home | Future study and career plans | draft | draft | draft | Questionnaire §8 | Mansur Murat |
| CI-05 | Education | KBTU: school, **major**, year | draft | draft | draft | Questionnaire §2 (major given on 2026-12-04) | Mansur Murat |
| CI-06 | Education | Previous high school: Specialized Lyceum No. 178, Almaty, 2024, informatics and mathematics | draft | draft | draft | Questionnaire §3 | Mansur Murat |
| CI-07 | Education | 5 subjects (semesters 1, 3, 4, 4, 5) + descriptions | draft | draft | draft | Questionnaire §4; one general course sentence added for Linear Algebra | Mansur Murat |
| CI-08 | Projects | *Mierco Clips* case study text (status: idea and concept, development not started) | draft | draft | draft | Questionnaire §5 + design sessions with Claude (2026-11-27 – 2026-12-01) | Mansur Murat |
| CI-09 | Projects | *Mierco Clips* logo and 5 interface screens (WebP) | n/a | n/a | n/a | Own design made on the Claude Design canvas; rendered to images locally on 2026-12-02 | Mansur Murat |
| CI-10 | Projects | luxhanters (freelance, delivered), Bring Trip Home (concept), consulting company website (9th grade) | draft | draft | draft | Questionnaire §5 | Mansur Murat |
| CI-11 | Activities | Hobbies: game development, photography, tours of Almaty | draft | draft | draft | Questionnaire §1, §6 | Mansur Murat |
| CI-12 | Activities | Achievements: robotics tournaments in 6th grade | draft | draft | draft | Questionnaire §7 (text only, no certificate scans) | Mansur Murat |
| CI-13 | Activities | Extracurricular: school events, freelance | draft | draft | draft | Questionnaire §7, §1 | Mansur Murat |
| CI-14 | Contact | Professional links: GitHub (lno-Mier), Telegram (@mierco); no LinkedIn | n/a | n/a | n/a | Questionnaire §9 | Mansur Murat |
| CI-15 | Contact | Privacy statement | draft | draft | draft | Written by me (this document §4) | Mansur Murat |
| CI-16 | All | UI strings: navigation, buttons, labels, validation, metadata, 404 | draft | draft | draft | Written by me, checked with Gemini | Mansur Murat |
| CI-17 | All | Logo "Mierco" (wordmark + sliced play icon) | n/a | n/a | n/a | Own design (Claude Design canvas, 2026-12-01) | Mansur Murat |
| CI-18 | All | Profile photo (optional) | n/a | n/a | n/a | Questionnaire §10, only a photo of me taken by me or with the photographer's permission | Mansur Murat |
| CI-19 | All | Fonts Nunito and Fredoka | n/a | n/a | n/a | Fontsource / Google Fonts | SIL Open Font License 1.1 |
| CI-20 | All | Interface icons: menu and close (own simple inline SVG lines) | n/a | n/a | n/a | Written by me in `Header.astro` | Mansur Murat |

> Third-party items (CI-19) are also listed with their licences in `docs/03_design.md`, section
> *Reuse and licences*.

---

## 2. Classification of personal details

| Detail | Classification | Decision and reason |
|---|---|---|
| First and last name (Mansur Murat) | **Public** | Needed to identify the owner of the site |
| Patronymic | Omitted | Not needed for a portfolio |
| Nickname "Mierco" | **Public** | Personal brand |
| Student ID | Omitted from content | Private identifier. It appears only in the hosting subdomain, because the course requires that naming |
| University (KBTU), school/faculty, major, year of study | **Public** | Required by the brief |
| Previous high school (name and city) | **Public** | Required by the brief; no class or teacher names |
| Completed subjects | **Public** | Required by the brief, **without grades** |
| Grades, GPA, transcripts, diplomas, certificate scans | Omitted | Forbidden by the brief ("Do not publish … grades or documents") |
| Achievements | **Public (text)** | Described in words; no scans of documents |
| Hobbies, interests, extracurricular activities | **Public** | Required by the brief; only what I am comfortable sharing |
| City of residence | **Public** at city level (optional) | General location only |
| Home address, date of birth, phone number, ID or passport numbers | Omitted | Private identifiers |
| Personal email address | Private | Given in the questionnaire, but not displayed and not written to the public repository; visitors use the contact form or Telegram |
| GitHub and Telegram username | **Public** | Professional contact channels chosen by me (no LinkedIn) |
| Client project name (luxhanters) | **Public** | My own freelance work; only the project name and type are published, no client data or private links |
| Private study details | Omitted (my decision, 2026-12-02) | Close to grade information, so the site states only the lesson learned ("studies must never be neglected") |
| Photo of me | **Public** (optional) | Only my own photo |
| Photos of or information about other people (classmates, team members, family) | Omitted | Only with written permission from that person, stored in `content/permissions/` |
| Contact form submissions | Private | Name, email, message and page language stored in MySQL with a salted hash of the IP address (rate limit only, the IP itself is not stored); never shown on the site; deleted after 90 days |

---

## 3. Privacy and ethical risk assessment

| Risk | What could go wrong | Likelihood | Mitigation in this project |
|---|---|---|---|
| **Oversharing** | Publishing details that help identity theft or stalking (address, phone, ID, schedule, grades) | Medium | Classification table above; checklist before every deployment; no photos with geotags (EXIF removed); student ID only in the required subdomain |
| **Copyright** | Using images, icons, fonts or texts without a licence; copying another student's site | Medium | Only own photos and own designs; fonts under OFL, icons under ISC with attribution; licences listed in the design doc; course descriptions written in my own words, not copied from syllabi |
| **False claims** | AI tools inventing achievements, skills, dates or links; exaggerated statements | High | Facts only from the questionnaire; AGENTS.md forbids invented facts; `TODO:` markers checked before release; every claim reviewed by me; the *Mierco Clips* case is clearly labelled as a **concept / in development**, not a launched product |
| **Bias in generated text** | AI translations or texts with stereotypes, overly promotional tone, gendered or culture-specific assumptions; Kazakh text in Russian word order | Medium | Neutral, factual tone; I review each language; Gemini checks for bias and unnatural phrasing; a Kazakh-speaking person reads the Kazakh version in the user test |
| **Account security** | Takeover of GitHub, InfinityFree, email or AI-tool accounts; leaked database credentials | Medium | Unique passwords and 2FA on GitHub and email; DB credentials only in `config.php` (git-ignored, not readable from the web); no credentials in the report or submission; repository checked for secrets before each push |
| **Contact form abuse** | Spam, injection, storing more data than necessary | Medium | Honeypot, time trap, rate limit, server-side validation, prepared statements; minimal fields; 90-day retention |

---

## 4. Contact method and privacy statement

**Contact method.** Visitors contact me through the form on the Contact page or through my professional
profiles (GitHub, Telegram username). My phone number and personal email are not shown.

**Privacy statement (English source text; translated into Kazakh and Russian on the site):**

> This website does not use analytics or tracking. The hosting provider sets one technical cookie (`__test`)
> to tell real browsers from bots. If you send a message through the contact form,
> I receive your name, email address, message and the language of the page. To limit spam, the server also
> stores a one-way hash of your IP address, not the address itself. I use this data only to reply to you.
> Messages are stored on my hosting provider's database (InfinityFree) and kept for 90 days: older messages
> are deleted automatically when a new message is sent. You can ask me to delete your message earlier by writing to me. Your language choice is saved
> only in your own browser (localStorage).

---

## 5. Permissions log

| Person | Information or photo | Permission given (date, how) | File |
|---|---|---|---|
| — | No information about other people is published in version 1.0 | — | — |
