import type { FC } from 'react';
import { msg } from '@lingui/core/macro';
import { setServerI18n } from '@/lib/i18n-lingui/utils/set-server-i18n';
import { Page } from '@/modules/landing/components/Page';

type HomePageProps = {
  params: Promise<{ language: string }>;
};

export async function generateMetadata(props: HomePageProps) {
  const { language } = await props.params;
  const i18n = setServerI18n(language);

  return {
    description: i18n._(
      msg`A clone-and-ship Next.js foundation with auth, locale-prefixed routes, oRPC, Drizzle, and TanStack Query conventions.`,
    ),
  };
}

const HomePage: FC = () => <Page />;

export default HomePage;
