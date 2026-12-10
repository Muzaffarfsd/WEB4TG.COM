'use client';

import { useEffect, useState, useRef } from 'react';

const GLYPHS = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩ0123456789/[]+#%';

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerKey?: string | number;
  speedMs?: number;
}

export function ScrambleText({ text, className = '', triggerKey, speedMs = 26 }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    let step = 0;
    const total = text.length;
    if (timerRef.current) window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      step += 0.65;
      const locked = Math.floor(step);
      let out = '';
      for (let i = 0; i < total; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '.' || ch === '[' || ch === ']' || i < locked) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);
      if (locked >= total && timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(text);
      }
    }, speedMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text, triggerKey, speedMs]);

  return <span className={className}>{display}</span>;
}
