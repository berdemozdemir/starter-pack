import type { Metadata } from 'next';
import type { FC, ReactNode } from 'react';
import './globals.css';
import { SITE_NAME } from '@/lib/constants/site';
import { resolveMetadataBase } from '@/lib/utils/resolve-metadata';

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'A clone-and-ship Next.js foundation with auth, locale-prefixed routes, oRPC, Drizzle, and TanStack Query conventions.',
};

type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout: FC<RootLayoutProps> = (props) => props.children;

export default RootLayout;
