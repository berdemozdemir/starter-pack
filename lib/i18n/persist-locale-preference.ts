import { LOCALE_COOKIE_KEY, type LocaleCode } from '@/lib/i18n/config';

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function persistLocalePreference(locale: LocaleCode) {
  document.cookie = `${LOCALE_COOKIE_KEY}=${locale};path=/;max-age=${ONE_YEAR_SECONDS};samesite=lax`;
}
