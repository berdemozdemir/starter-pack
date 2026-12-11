'use client';

import type { FC, ReactNode } from 'react';
import { motion } from 'motion/react';
import { revealGroupVariants } from '@/lib/motion/transitions';

type RevealGroupProps = {
  as: 'div' | 'ul' | 'ol';
  children: ReactNode;
  className?: string;
};

export const RevealGroup: FC<RevealGroupProps> = (props) => {
  const motionProps = {
    className: props.className,
    variants: revealGroupVariants,
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, amount: 0.2 },
  };

  if (props.as === 'ul')
    return <motion.ul {...motionProps}>{props.children}</motion.ul>;

  if (props.as === 'ol')
    return <motion.ol {...motionProps}>{props.children}</motion.ol>;

  return <motion.div {...motionProps}>{props.children}</motion.div>;
};
