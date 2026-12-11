'use client';

import type { FC, ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { presenceTransition } from '@/lib/motion/transitions';

type ExpandProps = {
  isOpen: boolean;
  children: ReactNode;
  className?: string;
};

export const Expand: FC<ExpandProps> = (props) => (
  <AnimatePresence initial={false}>
    {props.isOpen && (
      <motion.div
        key="expand"
        className={props.className}
        initial={{ height: 0, opacity: 0, overflow: 'hidden' }}
        animate={{
          height: 'auto',
          opacity: 1,
          transitionEnd: { overflow: 'visible' },
        }}
        exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
        transition={presenceTransition}
      >
        {props.children}
      </motion.div>
    )}
  </AnimatePresence>
);
