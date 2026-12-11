'use client';

import { useLayoutEffect, useRef, type FC } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { numberTransition } from '@/lib/motion/transitions';

type AnimatedNumberProps = {
  value: number;
  format: (_value: number) => string;
  className?: string;
};

export const AnimatedNumber: FC<AnimatedNumberProps> = (props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const displayedRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const format = props.format;

  useLayoutEffect(() => {
    const textNode = ref.current?.firstChild;
    if (!(textNode instanceof Text)) return;

    if (shouldReduceMotion || displayedRef.current === props.value) {
      displayedRef.current = props.value;
      textNode.nodeValue = format(props.value);
      return;
    }

    textNode.nodeValue = format(Math.round(displayedRef.current));
    const controls = animate(displayedRef.current, props.value, {
      ...numberTransition,
      onUpdate: (latest) => {
        displayedRef.current = latest;
        textNode.nodeValue = format(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [props.value, format, shouldReduceMotion]);

  return (
    <span ref={ref} className={props.className}>
      {props.format(props.value)}
    </span>
  );
};
