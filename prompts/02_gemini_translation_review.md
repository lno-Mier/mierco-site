# Prompt 02: Gemini, translation and bias review (T5)

**Where:** https://gemini.google.com. Use it **after** the real content is filled into
`site/src/content/*.json` and `site/src/i18n/*.json`.
**How:** paste the prompt, then paste the six JSON files where indicated (or attach them as files).

**After:** save the exact prompt and the full answer into `ai-evidence/05_gemini_translation.md`. Check
every suggestion yourself (or with a Kazakh-speaking person), then tell Claude Code which suggestions you
accept. Note at least one suggestion you rejected and why.

---8<--- COPY FROM HERE ---8<---

You are a professional Kazakh–Russian–English translator and editor who reviews website localisation.

Context: this is the personal website of Mansur Murat, a student at KBTU (Kazakh-British Technical University) in Almaty. English is the source language. The website has the same pages in Kazakh (kk), Russian (ru) and English (en). The JSON files below contain UI strings (`i18n/*.json`) and page content (`content/*.json`). Keys are identical in all languages.

Your tasks:
1. Check that every key exists in all three languages and that no value is untranslated, left in another language, or still contains "TODO".
2. Review the Kazakh text for grammar, spelling (including the letters ә, ғ, қ, ң, ө, ұ, ү, һ, і), natural word order and correct terminology for university and IT topics. Flag Russian calques and literal translations.
3. Review the Russian text for grammar, punctuation and natural style.
4. Check consistency: the same term must be translated the same way everywhere (for example navigation labels vs. page headings, "completed subjects", "extracurricular activities", "privacy").
5. Check meaning: the kk and ru texts must not add, remove or exaggerate facts compared with English. Flag any claim that sounds promotional or exaggerated.
6. Check for bias: gendered assumptions, stereotypes, culture-specific phrasing that may confuse readers, or a tone that is not neutral and professional.
7. Check UI micro-copy: button labels and validation messages must be short and clear, and fit on a 375px wide phone screen.

Rules:
- Do NOT change facts, names, dates or links. Do NOT invent new content.
- Keep the JSON keys unchanged.

Output format:
A) A table with columns: # | language | key | current text | problem type (grammar / terminology / consistency / meaning / bias / length / missing) | suggested text | reason.
B) A short list of terms with the recommended translation in kk / ru / en (a glossary).
C) Your overall assessment in 3–5 sentences, including how confident you are about the Kazakh suggestions.

Files:

[paste i18n/en.json]
[paste i18n/ru.json]
[paste i18n/kk.json]
[paste content/en.json]
[paste content/ru.json]
[paste content/kk.json]

---8<--- COPY TO HERE ---8<---
