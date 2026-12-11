import type { Transition, Variants } from 'motion/react';

export const easeApple = [0.32, 0.72, 0, 1] as const;

export const revealTransition: Transition = {
  duration: 0.8,
  ease: easeApple,
};

export const indicatorTransition: Transition = {
  type: 'spring',
  duration: 0.45,
  bounce: 0.18,
};

export const presenceTransition: Transition = {
  type: 'spring',
  duration: 0.45,
  bounce: 0,
};

export const numberTransition: Transition = {
  duration: 0.9,
  ease: easeApple,
};

export const revealGroupVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: '1.5rem' },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};
