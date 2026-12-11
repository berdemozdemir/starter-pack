'use client';

import type { FC, ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

type MotionProviderProps = {
  children: ReactNode;
};

export const MotionProvider: FC<MotionProviderProps> = (props) => (
  <MotionConfig reducedMotion="user">{props.children}</MotionConfig>
);
