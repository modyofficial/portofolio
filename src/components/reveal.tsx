'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { animate, inView } from 'motion';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Content is visible by default: only animate when it actually enters the viewport.
    return inView(ref.current, (element) => {
      const animation = animate(element, { opacity: [0.35, 1], transform: ['translateY(22px)', 'translateY(0px)'] }, { duration: 0.65, ease: [0.2, 0.75, 0.2, 1] });
      return () => animation.stop();
    }, { amount: 0.12 });
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
