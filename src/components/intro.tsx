'use client';
import { useEffect, useRef } from 'react';
import { Brand } from './brand';

export function Intro() {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      if (sessionStorage.getItem('mix-intro') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      sessionStorage.setItem('mix-intro', '1');
      element.current?.classList.add('intro-play');
    } catch { /* The site does not require storage. */ }
  }, []);
  return <div ref={element} className="intro" aria-hidden="true"><Brand /><span>THINK BEYOND.</span></div>;
}
