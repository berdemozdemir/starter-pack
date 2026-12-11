'use client';

import type { FC, ReactNode } from 'react';
import { AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

type AnimatedListProps = {
  children: ReactNode;
  className?: string;
};

export const AnimatedList: FC<AnimatedListProps> = (props) => (
  <div className={cn('relative', props.className)}>
    <AnimatePresence initial={false} mode="popLayout">
      {props.children}
    </AnimatePresence>
  </div>
);
