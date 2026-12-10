/**
 * Locale helpers for the Metadata Remover site.
 * Default locale is pt (Brazil). English lives at /en/, Spanish at /es/,
 * French at /fr/, German at /de/. Phase 1 pages only.
 */
export type Locale = "en" | "pt" | "es" | "fr" | "de";
export type DictLang = Locale;

export const LOCALES: Locale[] = ["pt", "en", "es", "fr", "de"];

export const HTML_LANG: Record<Locale, string> = { en: "en", pt: "pt-BR", es: "es", fr: "fr", de: "de" };

export const OG_LOCALE: Record<Locale, string> = { en: "en_US", pt: "pt_BR", es: "es_ES", fr: "fr_FR", de: "de_DE" };

/** The page types that exist in every locale in Phase 1. */
export const LOCALIZED_PATHS = ["/", "/tools", "/tools/remove-image-metadata", "/tools/remove-pdf-metadata", "/tools/view-metadata", "/tools/edit-metadata", "/privacy", "/terms", "/about", "/contact"];

export function localePath(locale: Locale, path: string): string {
  // Keep a #fragment intact: a trailing slash after the fragment
  // would make the browser look for id="howto/" instead of id="howto".
  const hashAt = path.indexOf('#');
  const base = hashAt === -1 ? path : path.slice(0, hashAt);
  const hash = hashAt === -1 ? '' : path.slice(hashAt);
  if (base === '/') return (locale === 'pt' ? '/' : '/' + locale + '/') + hash;
  const clean = base.endsWith('/') ? base : base + '/';
  return (locale === 'pt' ? clean : '/' + locale + clean) + hash;
}

/** Map of locale -> URL path for the same page, for hreflang and the picker. */
export function alternatesFor(path: string): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const l of LOCALES) out[l] = localePath(l, path);
  return out;
}
