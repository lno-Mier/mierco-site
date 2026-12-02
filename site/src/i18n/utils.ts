// Language helpers. All visible text comes from the JSON files (AGENTS.md §4, AC-13).
import kk from './kk.json';
import ru from './ru.json';
import en from './en.json';
import kkData from '../data/kk.json';
import ruData from '../data/ru.json';
import enData from '../data/en.json';

export const languages = ['kk', 'ru', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export const pages = ['home', 'education', 'projects', 'activities', 'contact'] as const;
export type PageKey = (typeof pages)[number];

type UiStrings = typeof en;
type Content = typeof enData;

const strings: Record<Lang, UiStrings> = { kk, ru, en };
const content: Record<Lang, Content> = { kk: kkData, ru: ruData, en: enData };

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (languages as readonly string[]).includes(value);
}

/** UI strings for a language (navigation, labels, messages, metadata). */
export function ui(lang: Lang): UiStrings {
  return strings[lang];
}

/** Page content for a language (bio, education, projects, activities, contact). */
export function data(lang: Lang): Content {
  return content[lang];
}

/** Replaces {placeholders} such as {name} or {year}. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

/** Path slug of a page, identical in every language: '' for home, 'projects/' etc. */
export function pageSlug(page: PageKey): string {
  return page === 'home' ? '' : `${page}/`;
}

/** URL of a page in a given language, e.g. localizedPath('kk', 'projects') → '/kk/projects/'. */
export function localizedPath(lang: Lang, page: PageKey): string {
  return `/${lang}/${pageSlug(page)}`;
}

/** Language of the current URL (first path segment), or the default language. */
export function getLangFromUrl(url: URL): Lang {
  const segment = url.pathname.split('/')[1];
  return isLang(segment) ? segment : defaultLang;
}

/** Document title: the home page uses its own title, other pages get "Title — Name". */
export function pageTitle(lang: Lang, page: PageKey): string {
  const name = data(lang).person.name;
  const title = fill(ui(lang).pages[page].title, { name });
  return page === 'home' ? title : `${title} — ${name}`;
}

export function pageDescription(lang: Lang, page: PageKey): string {
  return fill(ui(lang).pages[page].description, { name: data(lang).person.name });
}
