'use client';

import type { FC, ReactNode } from 'react';
import { motion } from 'motion/react';
import { revealItemVariants } from '@/lib/motion/transitions';

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export const Reveal: FC<RevealProps> = (props) => (
  <motion.div
    className={props.className}
    variants={revealItemVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
  >
    {props.children}
  </motion.div>
);
