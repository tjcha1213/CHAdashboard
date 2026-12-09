import { cloneElement, createContext, isValidElement, useContext } from 'react';
import type { ReactNode, ReactElement } from 'react';
import catalog from './locales/catalog.json';

export const languages = [
  { code: 'en', label: 'English', locale: 'en-US' },
  { code: 'es', label: 'Español', locale: 'es-US' },
  { code: 'pt', label: 'Português', locale: 'pt-BR' },
  { code: 'ht', label: 'Kreyòl ayisyen', locale: 'ht-HT' },
  { code: 'zh', label: '中文（简体）', locale: 'zh-CN' },
  { code: 'ar', label: 'العربية', locale: 'ar' },
  { code: 'am', label: 'አማርኛ', locale: 'am-ET' },
] as const;
export type Language = typeof languages[number]['code'];
export const LanguageContext = createContext<Language>('en');
export const useLanguage = () => useContext(LanguageContext);
export function formatDateTime(value: string, language: Language): string {
  // Haitian Creole has no date locale in many browsers; numeric French-Haiti
  // formatting avoids falling back to English month names or AM/PM labels.
  const locale = language === 'ht' ? 'fr-HT' : languages.find(l => l.code === language)!.locale;
  return new Date(value).toLocaleString(locale);
}
export function initialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('cha-language');
    if (languages.some(l => l.code === saved)) return saved as Language;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return 'en';
}
const entries = catalog as Record<string, string[]>;
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patterns = Object.keys(entries).filter(key => /\{\d+\}/.test(key))
  .sort((a, b) => b.replace(/\{\d+\}/g, '').length - a.replace(/\{\d+\}/g, '').length)
  .map(key => ({ key, indices: [...key.matchAll(/\{(\d+)\}/g)].map(m => Number(m[1])),
    regex: new RegExp('^' + key.split(/(\{\d+\})/).map(p => /^\{\d+\}$/.test(p) ? '(.+?)' : escapeRegex(p)).join('') + '$') }));

// Translate display text only. Internal status values, names, addresses, file names,
// and user-authored text are never sent to a translation service or mutated.
export function translate(text: string, language: Language, depth = 0): string {
  if (language === 'en' || !text.trim() || depth > 8) return text;
  const source = text.trim();
  const column = languages.findIndex(l => l.code === language) - 1;
  const locale = languages.find(l => l.code === language)!.locale;
  const finish = (value: string) => text.slice(0, text.indexOf(source)) + value + text.slice(text.indexOf(source) + source.length);
  if (entries[source]) return finish(entries[source][column]);
  // Dates are localized independently from the record's stable stored value.
  if (/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}(, \d{4})?$/.test(source)) {
    const hasYear = /, \d{4}$/.test(source);
    const date = new Date(hasYear ? source : source + ', 2026');
    if (language === 'ht') {
      const months = ['janv.', 'fevr.', 'mas', 'avr.', 'me', 'jen', 'jiyè', 'out', 'sept.', 'okt.', 'nov.', 'des.'];
      return finish(`${date.getDate()} ${months[date.getMonth()]}${hasYear ? ` ${date.getFullYear()}` : ''}`);
    }
    return finish(new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', ...(hasYear ? {year: 'numeric'} as const : {}) }).format(date));
  }
  if (/^\d{1,2}\/\d{1,2}\/\d{4}(, .+)?$/.test(source)) {
    const date = new Date(source);
    if (!Number.isNaN(date.getTime())) return finish(source.includes(',') ? formatDateTime(source, language) : date.toLocaleDateString(language === 'ht' ? 'fr-HT' : locale));
  }
  const activity = source.match(/^((?:[A-Z][a-z]{2} \d{1,2}(?:, \d{4})?|\d{1,2}\/\d{1,2}\/\d{4}, .+?)) · (.+)$/);
  if (activity) return finish(translate(activity[1], language, depth + 1) + ' · ' + translate(activity[2], language, depth + 1));
  for (const pattern of patterns) {
    const match = source.match(pattern.regex);
    if (!match) continue;
    const values: Record<number, string> = {};
    pattern.indices.forEach((index, i) => { values[index] = translate(match[i + 1], language, depth + 1); });
    return finish(entries[pattern.key][column].replace(/\{(\d+)\}/g, (_, n) => values[Number(n)]));
  }
  // Composite record labels and activity entries retain their identifiers.
  for (const separator of [' · ', ', ', ': ']) {
    if (source.includes(separator)) return finish(source.split(separator).map(part => translate(part, language, depth + 1)).join(separator));
  }
  if (source.endsWith('.')) {
    const body = translate(source.slice(0, -1), language, depth + 1);
    if (body !== source.slice(0, -1)) return finish(body + '.');
  }
  return text;
}

// React render-time localization keeps the DOM owned by React, unlike page
// translation widgets. Explicit option values preserve filtering and updates.
export function localize(node: ReactNode, language: Language): ReactNode {
  if (typeof node === 'string') return translate(node, language);
  if (Array.isArray(node)) return node.map((child, index) => {
    const translated = localize(child, language);
    return isValidElement(translated) && translated.key === null
      ? cloneElement(translated, { key: `text-slot-${index}` }) : translated;
  });
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string, unknown>>;
  const props = element.props;
  if (props.translate === 'no') return element;
  const patch: Record<string, unknown> = {};
  for (const key of ['title', 'aria-label', 'placeholder', 'alt']) {
    if (typeof props[key] === 'string') patch[key] = translate(props[key], language);
  }
  if (element.type === 'option' && props.value === undefined) patch.value = props.children;
  if (props.children !== undefined) patch.children = localize(props.children as ReactNode, language);
  return cloneElement(element, patch);
}
