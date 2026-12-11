import type { FC, ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Providers } from '@/components/providers';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { allMessages } from '@/integrations/lingui/get-messages';
import {
  getAvailableLocaleCodes,
  isSupportedLocaleCode,
  Locales,
} from '@/lib/i18n/config';
import { LanguageSwitcher } from '@/lib/i18n/components/LanguageSwitcher';
import { setServerI18n } from '@/lib/i18n-lingui/utils/set-server-i18n';

export function generateStaticParams() {
  return getAvailableLocaleCodes().map((language) => ({ language }));
}

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ language: string }>;
};

const LocaleLayout: FC<LocaleLayoutProps> = async (props) => {
  const { language } = await props.params;

  if (!isSupportedLocaleCode(language)) notFound();

  setServerI18n(language);

  return (
    <html lang={Locales[language].code} suppressHydrationWarning>
      <body className="bg-background text-foreground min-h-dvh antialiased">
        <Providers locale={language} allMessages={allMessages}>
          <div className="flex min-h-dvh flex-col">
            <header className="flex justify-end px-6 py-4">
              <div className="flex items-center gap-2">
                <ThemeSwitcher />
                <LanguageSwitcher />
              </div>
            </header>

            <div className="flex flex-1 flex-col">{props.children}</div>
          </div>
        </Providers>
      </body>
    </html>
  );
};

export default LocaleLayout;
