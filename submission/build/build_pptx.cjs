// Builds submission/05_presentation.pptx. Needs pptxgenjs (TOOLS = folder with node_modules) and APPLY_THEME = path to apply_theme.js.
const path = require('path'); const { createRequire } = require('module');
const req = createRequire(path.join(process.env.TOOLS || process.cwd(), 'x.js')); const Pptx = req('pptxgenjs');
const { applyTheme } = require(process.env.APPLY_THEME);
const root = path.join(__dirname, '../../'); const shot = (n) => `${root}submission/screenshots/shot-${n}.png`;
const THEME = { name: 'Mierco', headFontFace: 'Calibri', bodyFontFace: 'Calibri', colors: { dk1: '0E0F12', lt1: 'F2F3F5', dk2: '17191E', lt2: 'A0A6B1', accent1: 'C6F432', accent2: '2A2E36', accent3: '7FA31A', accent4: 'FF8A80', accent5: '6E7683', accent6: 'DDE1E7', hlink: 'C6F432', folHlink: 'A0A6B1' } };
const p = new Pptx(); p.layout = 'LAYOUT_WIDE'; p.title = 'Mierco: a personal website in three languages'; p.author = 'Mansur Murat'; p.theme = { headFontFace: 'Calibri', bodyFontFace: 'Calibri' };
const C = p.SchemeColor, BG = C.text1, TXT = C.background1, CARD = C.text2, MUTED = C.background2, LIME = C.accent1;
const num = { x: 12.2, y: 6.95, w: 0.6, h: 0.3, fontSize: 11, color: MUTED, align: 'right' };
const title = (o) => ({ placeholder: { options: { name: 'title', type: 'title', margin: 0, color: TXT, bold: true, align: 'left', valign: 'middle', ...o }, text: 'Title' } });
p.defineSlideMaster({ title: 'Cover', background: { color: BG }, objects: [title({ x: 0.6, y: 2.35, w: 5.9, h: 2.1, fontSize: 44 }), { placeholder: { options: { name: 'sub', type: 'body', x: 0.6, y: 4.8, w: 5.9, h: 1.5, margin: 0, fontSize: 18, color: MUTED, valign: 'top' }, text: 'Details' } }] });
p.defineSlideMaster({ title: 'Content', background: { color: BG }, slideNumber: num, objects: [title({ x: 0.6, y: 0.4, w: 12.1, h: 0.9, fontSize: 36 })] });
const t = (s, x, y, w, h, text, o = {}) => s.addText(text, { isTextBox: true, x, y, w, h, margin: 0, fontSize: 16, color: TXT, valign: 'top', objectName: `Text ${String(Array.isArray(text) ? text[0].text : text).slice(0, 24)}`, ...o });
const card = (s, x, y, w, h, name, fill = CARD) => s.addShape('roundRect', { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: name });
const add = (sec, ttl, notes) => { const s = p.addSlide({ masterName: 'Content', sectionTitle: sec }); s.addText(ttl, { placeholder: 'title' }); s.addNotes(notes); return s; };
const pic = (s, n, x, y, w, alt, ratio = 0.625) => { s.addShape('rect', { x: x - 0.03, y: y - 0.03, w: w + 0.06, h: w * ratio + 0.06, fill: { color: C.accent2 }, line: { color: C.accent2, width: 0 }, objectName: `Frame ${n}` }); s.addImage({ path: shot(n), x, y, w, h: w * ratio, altText: alt, objectName: alt }); };

p.addSection({ title: 'Overview' });
let s = p.addSlide({ masterName: 'Cover', sectionTitle: 'Overview' });
s.addImage({ path: path.join(process.env.TOOLS, 'mark.png'), x: 0.6, y: 1.0, w: 1.15, h: 1.15, altText: 'Mierco logo', objectName: 'Logo' });
s.addText('Mierco: a personal website in three languages', { placeholder: 'title' });
s.addText([{ text: 'Mansur Murat', options: { breakLine: true } }, { text: 'Software Engineering, TSIS #01, KBTU', options: { breakLine: true } }, { text: '24b031905.freedev.app', options: { color: LIME } }], { placeholder: 'sub' });
pic(s, 'home-en', 7.0, 1.95, 5.75, 'English home page');
s.addNotes('This is my personal website. It is in Kazakh, Russian and English, and it is live on free hosting. I built it with Claude Code.');

s = add('Overview', 'One profile, readable in three languages', 'The site has five pages: Home, Education, Projects, Activities and Contact. The language switcher keeps the visitor on the same page. The main project, Mierco Clips, is a concept and is labelled as a concept.');
[['home-kk', 'Қазақша'], ['home-ru', 'Русский'], ['home-en', 'English']].forEach(([n, l], i) => { const x = 0.6 + i * 4.1; pic(s, n, x, 1.6, 3.9, `Home page, ${l}`); t(s, x, 4.15, 3.9, 0.35, l, { bold: true, fontSize: 18, color: LIME }); });
[['Same page after a switch', 'The menu, text, title and form messages all change with the language.'], ['Five pages', 'Home, Education, Projects, Activities and Contact.'], ['Only real facts', 'Everything about me comes from my own answers, not from AI.']].forEach(([h, b], i) => { const x = 0.6 + i * 4.1; t(s, x, 4.95, 3.9, 0.4, h, { bold: true, fontSize: 20 }); t(s, x, 5.4, 3.7, 1.1, b, { color: MUTED }); });

p.addSection({ title: 'Development' });
s = add('Development', 'From a video idea to a live site in one week', 'It started with a question about a Telegram bot that cuts videos. Then I chose the name and logo. The course brief asked for a personal website, so the idea became one project on it. I first planned to use Bolt.new, but chose Claude Code.');
s.addShape('line', { x: 0.9, y: 2.25, w: 11.4, h: 0, line: { color: C.accent2, width: 3 }, objectName: 'Timeline' });
[['27 Nov', 'Idea', 'A Telegram bot that cuts long videos into shorts'], ['1 Dec', 'Design', 'App mockups, the Mierco logo, dark and lime colours'], ['2 Dec', 'First version', 'Requirements first, then pages, form and first upload'], ['4 Dec', 'Release', 'AI reviews, live tests, fixes and version 1.0.0']].forEach(([d, h, b], i) => { const x = 0.6 + i * 3.08;
  s.addShape('ellipse', { x, y: 1.95, w: 0.6, h: 0.6, fill: { color: LIME }, objectName: `Point ${i + 1}` }); t(s, x, 1.95, 0.6, 0.6, String(i + 1), { align: 'center', valign: 'middle', bold: true, fontSize: 18, color: BG });
  card(s, x, 2.95, 2.85, 2.5, `Card ${h}`); t(s, x + 0.25, 3.2, 2.4, 0.35, d, { color: LIME, bold: true }); t(s, x + 0.25, 3.6, 2.4, 0.45, h, { bold: true, fontSize: 22 }); t(s, x + 0.25, 4.2, 2.4, 1.5, b, { color: MUTED }); });

s = add('Development', 'Static pages, with one script for messages', 'The text is stored in JSON files, separately from the design. Astro turns it into ordinary HTML pages, which work on free hosting without Node.js. The only server code is one PHP file for the contact form. It checks every message again on the server.');
const flow = (y, label, items) => { t(s, 0.6, y, 3, 0.4, label, { color: LIME, bold: true, fontSize: 18 }); items.forEach(([h, b], i) => { const x = 0.6 + i * 4.2; card(s, x, y + 0.5, 3.6, 1.4, `Box ${h}`); t(s, x + 0.25, y + 0.68, 3.1, 0.4, h, { bold: true, fontSize: 20 }); t(s, x + 0.25, y + 1.12, 3.15, 0.65, b, { color: MUTED, fontSize: 15 });
  if (i < 2) s.addShape('rightArrow', { x: x + 3.72, y: y + 1.05, w: 0.36, h: 0.3, fill: { color: LIME }, objectName: 'Arrow' }); }); };
flow(1.55, 'Pages', [['JSON files', 'Text in Kazakh, Russian and English'], ['Astro', 'Builds 17 HTML pages on my PC'], ['InfinityFree', 'Serves the pages over HTTPS']]);
flow(4.2, 'Contact form', [['Form', 'Shows errors in the visitor’s language'], ['contact.php', 'Checks the data and blocks spam'], ['MySQL', 'Table for messages, 90-day retention']]);

p.addSection({ title: 'Quality' });
s = add('Quality', 'The live site passes the main quality checks', 'All numbers come from tests on the deployed site on 4 December. Lighthouse was run on three pages. I did not test with a screen reader, Firefox or an iPhone.');
[['15', 'pages fit four screen widths without sideways scrolling'], ['0', 'accessibility violations found by axe'], ['100', 'Lighthouse accessibility score on three pages'], ['99–100', 'Lighthouse performance score on three pages']].forEach(([n, b], i) => { const x = 0.6 + (i % 2) * 3.45, y = 1.6 + Math.floor(i / 2) * 2.55; card(s, x, y, 3.2, 2.3, `Result ${n}`); t(s, x + 0.25, y + 0.2, 2.8, 1.0, n, { fontSize: 54, bold: true, color: LIME, valign: 'middle' }); t(s, x + 0.25, y + 1.3, 2.7, 0.85, b); });
pic(s, 'm-home', 7.85, 1.6, 2.24, 'Home page on a phone', 1266 / 585); pic(s, 'm-contact', 10.4, 1.6, 2.24, 'Contact page on a phone', 1266 / 585);

s = add('Quality', 'A second AI found what the first one missed', 'Claude Code wrote the code. ChatGPT reviewed the repository, Gemini reviewed the translations and Perplexity checked the hosting rules. Each suggestion was checked before a decision. The table shows the ChatGPT review.');
const cell = (text, o = {}) => ({ text, options: { color: TXT, fontSize: 16, valign: 'middle', fill: { color: CARD }, ...o } });
const head = (x) => cell(x, { bold: true, color: BG, fill: { color: LIME } });
s.addTable([[head('Decision'), head('Suggestion'), head('What happened')],
  [cell('Accepted: 4', { bold: true }), cell('My patronymic was public in the repository'), cell('Removed from the files and Git history')],
  [cell('Corrected: 2', { bold: true }), cell('Old messages might stay longer than 90 days'), cell('Cleanup runs earlier; the privacy text gives the exact rule')],
  [cell('Rejected: 2', { bold: true }), cell('Mierco Clips technologies look invented'), cell('They are real plans and are labelled as planned')]],
  { x: 0.6, y: 1.6, w: 12.1, colW: [2.3, 4.9, 4.9], rowH: [0.5, 0.75, 0.75, 0.75], border: { type: 'solid', pt: 1, color: THEME.colors.accent2 }, objectName: 'Review decisions' });
[['Claude Code', 'Code, design, tests'], ['ChatGPT', 'Code review'], ['Gemini', 'Translation review'], ['Perplexity', 'Hosting limits']].forEach(([h, b], i) => { const x = 0.6 + i * 3.08; card(s, x, 5.0, 2.85, 1.25, `Tool ${h}`); t(s, x + 0.25, 5.18, 2.4, 0.4, h, { bold: true, fontSize: 20 }); t(s, x + 0.25, 5.65, 2.4, 0.4, b, { color: MUTED }); });

s = add('Quality', 'Three problems showed up only on the live site', 'The lost click was the most surprising one: the error text disappeared, the button moved, and the click missed it. Reading the code did not show this. A browser test did.');
[['The first click on “Send” was lost', 'The error text disappeared and moved the button.', 'Errors are now checked while typing.'], ['The privacy text was wrong', 'It said “no cookies”, but the hosting sets a technical one.', 'The text now names this cookie in three languages.'], ['The form could not save messages', 'The database settings file was missing on the server.', process.env.FORM_OK ? 'The file was added and a test message was saved.' : 'The file is added. The database password is still needed.']].forEach(([h, a, b], i) => { const x = 0.6 + i * 4.1; card(s, x, 1.6, 3.9, 4.7, `Problem ${i + 1}`);
  t(s, x + 0.3, 1.85, 3.3, 0.95, h, { bold: true, fontSize: 22 }); t(s, x + 0.3, 3.0, 3.3, 0.3, 'Cause', { color: MUTED, bold: true, fontSize: 14 }); t(s, x + 0.3, 3.35, 3.3, 0.95, a); t(s, x + 0.3, 4.55, 3.3, 0.3, 'Fix', { color: LIME, bold: true, fontSize: 14 }); t(s, x + 0.3, 4.9, 3.3, 1.1, b); });

p.addSection({ title: 'Summary' });
s = add('Summary', 'What the report covers and what is still open', 'The report has the full evidence for each task. The right side shows honest limits. The next step for me is a small working prototype of Mierco Clips.');
[['Plan', '13 functional requirements, 9 user stories, 20 backlog items'], ['Privacy', 'Personal details classified as public or private'], ['Design', 'Sitemap, wireframes, UML diagrams, 7 design decisions'], ['Testing', '24 test cases linked to 13 acceptance criteria'], ['Launch', 'HTTPS site, public repository, release v1.0.1']].forEach(([h, b], i) => { const y = 1.6 + i * 0.96; card(s, 0.6, y, 7.3, 0.8, `Report ${h}`); t(s, 0.85, y, 1.4, 0.8, h, { bold: true, fontSize: 18, color: LIME, valign: 'middle' }); t(s, 2.2, y, 5.6, 0.8, b, { valign: 'middle' }); });
card(s, 8.3, 1.6, 4.4, 4.64, 'Still open'); t(s, 8.6, 1.85, 3.8, 0.45, 'Still open', { bold: true, fontSize: 22 });
const open = [...(process.env.FORM_OK ? [] : ['Saving form messages']), ...(process.env.USER_TEST_OK ? [] : ['Four of five user-test tasks']), 'Screen reader, Firefox and iPhone tests', 'A Kazakh reader’s check of the text'];
t(s, 8.6, 2.5, 3.8, 3.4, open.map((x, i) => ({ text: x, options: { bullet: true, paraSpaceAfter: 10, breakLine: i < open.length - 1 } })), { fontSize: 18 });
(async () => { const f = root + 'submission/05_presentation.pptx'; await p.writeFile({ fileName: f }); await applyTheme(f, THEME); })();
