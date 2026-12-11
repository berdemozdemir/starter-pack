import { flushSync } from 'react-dom';

type StartThemeTransitionArgs = {
  origin: HTMLElement | null;
  apply: () => void;
};

export const startThemeTransition = (args: StartThemeTransitionArgs) => {
  const root = document.documentElement;
  const shouldReduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (!document.startViewTransition || !args.origin || shouldReduceMotion) {
    args.apply();
    return;
  }

  const rect = args.origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  root.dataset.themeTransition = '';
  const transition = document.startViewTransition(() => {
    flushSync(args.apply);
  });

  void transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0 at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 600,
        easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });

  void transition.finished.finally(() => {
    delete root.dataset.themeTransition;
  });
};
