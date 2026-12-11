'use client';

import type { FC, ReactNode, Ref } from 'react';
import { motion } from 'motion/react';
import { presenceTransition } from '@/lib/motion/transitions';

type AnimatedListItemProps = {
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
};

export const AnimatedListItem: FC<AnimatedListItemProps> = ({
  ref,
  className,
  children,
}) => (
  <motion.div
    ref={ref}
    layout="position"
    className={className}
    initial={{ opacity: 0, scale: 0.97, y: '0.5rem' }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.2 },
    }}
    transition={presenceTransition}
  >
    {children}
  </motion.div>
);
