'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStudio } from '@/lib/studio-context';
import { STUDIO_CONTACTS } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

const GHOST_ICONS: Record<string, string> = {
  cursor: '/media/stickers/cursor.png',
  tg: '/media/stickers/tg.png',
  sneaker: '/media/stickers/sneaker.png',
  fashion: '/media/stickers/fashion.png',
  beauty: '/media/stickers/beauty.png',
  tech: '/media/stickers/tech.png',
};

export function ManifestoSection() {
  const { spawnedStickers } = useStudio();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-manifesto-reveal]', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--surface)] dot-matrix-bg py-24 md:py-36 lg:py-44"
    >
      {/* Subtle monochrome halftone ghost echoes of Hero physics stickers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {spawnedStickers.map((st, idx) => {
          const src = GHOST_ICONS[st.kind];
          if (!src) return null;
          return (
            <div
              key={st.id}
              className="absolute transition-transform duration-1000 ease-out"
              style={{
                left: `${st.xNorm * 100}%`,
                top: `${(st.yNorm * 72 + (idx % 3) * 8) % 84}%`,
                transform: `translate(-50%, -50%) rotate(${st.rot}deg)`,
              }}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-20 w-20 md:h-28 md:w-28 object-contain opacity-[0.07] grayscale contrast-125"
              />
            </div>
          );
        })}
      </div>

      {/* Asymmetric 3-Column Editorial Layout matching Reference Section 2 */}
      <div className="relative z-10 grid grid-cols-1 gap-12 px-5 md:grid-cols-3 md:gap-0 md:px-6 lg:px-14">
        {/* Column 1 — Real Mobile App Screen in Clean Editorial Frame (Zero water/glass stock!) */}
        <div data-manifesto-reveal className="relative pr-0 md:pr-8 lg:pr-12">
          <div className="relative mx-auto md:mx-0 flex aspect-[4/5] w-full max-w-[350px] items-center justify-center overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[#F3F4F6] p-6 shadow-[var(--shadow-studio)]">
            <div className="relative h-full w-[205px] overflow-hidden rounded-[28px] border-[6px] border-[#111318] bg-white shadow-[0_24px_50px_-14px_rgba(15,23,42,0.28)]">
              <img
                src="/media/screens/screen-odezhda.png"
                alt="Реальный экран магазина одежды в Telegram"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <svg
              aria-hidden="true"
              width="34"
              height="34"
              viewBox="0 0 34 34"
              className="absolute top-3 left-3 drop-shadow-sm"
            >
              <path d="M24 5L9 29" stroke="#B7F000" strokeWidth="4.5" strokeLinecap="round" />
            </svg>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-[4px] bg-white/92 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#0B0D12] shadow-sm backdrop-blur-md">
              <span>РЕАЛЬНЫЙ ЭКРАН</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B7F000]" />
                0.7 СЕК СТАРТ
              </span>
            </div>
          </div>
        </div>

        {/* Columns 2–3 — Crisp Editorial Statement */}
        <div className="md:col-span-2 flex flex-col justify-between md:pl-6 lg:pl-12">
          <div data-manifesto-reveal className="max-w-3xl">
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-5">
              [ 01 · ПОЧЕМУ TELEGRAM В СНГ ]
            </span>
            <h2 className="font-sans text-[clamp(1.65rem,3.3vw,3.05rem)] font-medium leading-[1.16] tracking-[-0.03em] text-[var(--ink)]">
              Переносим продажи, каталог и онлайн-запись туда, где ваши клиенты уже открывают чаты по{' '}
              <em className="font-serif italic font-normal text-[var(--accent)]">40 раз в день</em> — без
              скачивания приложений и комиссий маркетплейсов.
            </h2>

            <p className="mt-7 max-w-2xl text-[15px] md:text-[17px] leading-[1.65] text-[var(--ink-secondary)]">
              Разрабатываем{' '}
              <a
                href="#showcase"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--ink)] text-[var(--ink)]"
              >
                магазины одежды, обуви, кроссовок, техники Apple, салоны красоты и B2B-платформы
              </a>{' '}
              с прямыми оплатами по СБП, ЮKassa и картам СНГ. Первая рабочая версия в вашем Telegram — через 3
              дня, полный запуск — за 7–14 дней.{' '}
              <a
                href={STUDIO_CONTACTS.telegramManager}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--ink)] text-[var(--ink)]"
              >
                Написать напрямую →
              </a>
            </p>
          </div>

          <div
            data-manifesto-reveal
            className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-4"
          >
            {[
              { val: '13', label: 'Живых демо-приложений' },
              { val: '0%', label: 'Комиссий с ваших продаж' },
              { val: '3 дня', label: 'До первого прототипа' },
              { val: 'СНГ', label: 'РФ · КЗ · КР · РБ · УЗ' },
            ].map((m) => (
              <div key={m.label}>
                <div className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)] tabular-nums">
                  {m.val}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
