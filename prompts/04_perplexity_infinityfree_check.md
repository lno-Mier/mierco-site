# Prompt 04: Perplexity, checking hosting constraints with sources (planning, T8)

**Where:** https://www.perplexity.ai (free search mode is enough). Run it **now**: the answers affect
the design of the contact form and the deployment plan.

**After:** save the exact prompt and the full answer **with the source links** into
`ai-evidence/02_perplexity_hosting.md`. Open at least 3 of the cited sources yourself and check that they
say what Perplexity claims. Note any claim you could not confirm. Tell Claude Code the results; the
constraints table in `docs/06_deployment.md` will be updated.

---8<--- COPY FROM HERE ---8<---

I am deploying a static website (HTML/CSS/JS built locally with Astro) plus one small PHP 8 script that writes to MySQL on InfinityFree free hosting, using a free subdomain such as `example.freedev.app`. Answer each question below with a short, direct answer and cite official InfinityFree sources (infinityfree.com, forum.infinityfree.com knowledge base) first; mark anything that comes only from third-party sites or is older than 2024.

1. Which PHP versions are available on the free plan, and can I choose the version?
2. Is MySQL available on the free plan? Is remote MySQL access allowed, or only from scripts on the same account? How many databases?
3. Does the PHP `mail()` function work on the free plan? If not, what do they recommend (SMTP)?
4. Can I get HTTPS on a free InfinityFree subdomain (for example `*.freedev.app`)? Is it automatic or do I have to request a certificate in the control panel? How long does it take?
5. Are `.htaccess` files supported, including `mod_rewrite` redirects to HTTPS, `ErrorDocument 404` and `Header set` (mod_headers) for security headers such as Content-Security-Policy?
6. Does InfinityFree use a JavaScript "browser check" or anti-bot challenge (for example the `__test` cookie / aes.js) that blocks non-browser HTTP clients, fetch from other domains or automated testing tools? Does it affect same-origin `fetch()` POST requests from my own pages?
7. What are the main limits of the free plan: daily hits, inodes/file count, maximum file size, CPU limits, and the rules that lead to account suspension or deactivation (for example inactivity)?
8. Is uploading through the online File Manager (including "Upload & Unzip") and through FTP both supported? Which folder must the site go into (`htdocs`)?
9. Can I create custom 404 error pages?
10. Is there any rule against personal portfolio sites or storing contact-form messages in MySQL?

Finish with a short table: question | answer | source link | confidence (high / medium / low).

---8<--- COPY TO HERE ---8<---
