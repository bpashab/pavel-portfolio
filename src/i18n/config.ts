export const locales = ["uk", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function ensureTrailingSlash(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (normalized.endsWith("/") || /\.[a-z0-9]+$/i.test(normalized)) {
    return normalized;
  }
  return `${normalized}/`;
}

export function localizePath(pathname: string, locale: Locale): string {
  const normalizedPath = ensureTrailingSlash(pathname);

  if (/^\/(uk|en)(?=\/|$)/.test(normalizedPath)) {
    return ensureTrailingSlash(normalizedPath.replace(/^\/(uk|en)(?=\/|$)/, `/${locale}`));
  }

  return ensureTrailingSlash(`/${locale}${normalizedPath === "/" ? "/" : normalizedPath}`);
}
