import type { Locale } from '../dict';
import type { LocaleContent } from './types';
import { PT } from './pt';
import { EN } from './en';
import { ES } from './es';
import { FR } from './fr';
import { DE } from './de';

export * from './types';

export const CONTENT: Partial<Record<Locale, LocaleContent>> = {
  pt: PT,
  en: EN,
  es: ES,
  fr: FR,
  de: DE,
};

export function getContent(locale: Locale): LocaleContent | null {
  return CONTENT[locale] ?? null;
}
