'use client';

import type { FC, ReactNode } from 'react';
import { motion } from 'motion/react';
import { revealItemVariants } from '@/lib/motion/transitions';

type RevealItemProps = {
  as: 'div' | 'li';
  children: ReactNode;
  className?: string;
};

export const RevealItem: FC<RevealItemProps> = (props) => {
  if (props.as === 'li')
    return (
      <motion.li className={props.className} variants={revealItemVariants}>
        {props.children}
      </motion.li>
    );

  return (
    <motion.div className={props.className} variants={revealItemVariants}>
      {props.children}
    </motion.div>
  );
};
