import 'server-only';

import { setI18n } from '@lingui/react/server';
import { getI18nInstance } from '@/integrations/lingui/get-i18n-instance';
import { DEFAULT_LOCALE_CODE, isSupportedLocaleCode } from '@/lib/i18n/config';

export function setServerI18n(language: string) {
  const locale = isSupportedLocaleCode(language)
    ? language
    : DEFAULT_LOCALE_CODE;

  const i18n = getI18nInstance(locale);

  setI18n(i18n);

  return i18n;
}
