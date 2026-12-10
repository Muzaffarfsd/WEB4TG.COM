'use client';

import dynamic from 'next/dynamic';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useStudio } from '@/lib/studio-context';
import { STUDIO_CONTACTS } from '@/data/projects';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { soundEngine } from '@/lib/sound-engine';

const HeroGlassScene = dynamic(
  () => import('@/components/webgl/HeroGlassScene').then((m) => m.HeroGlassScene),
  { ssr: false }
);

export function HeroSection({ onQuickDemo }: { onQuickDemo: () => void }) {
  const { setCursor, heroSpawnTriggerRef } = useStudio();

  const handleCanvasClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    heroSpawnTriggerRef.current?.(e.clientX, e.clientY);
  };

  return (
    <section
      id="hero"
      onClick={handleCanvasClick}
      onMouseEnter={() => setCursor('sticker', 'КЛИК · 3D СТИКЕР')}
      onMouseLeave={() => setCursor('default')}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden select-none"
    >
      {/* Real-time Airy Sky + Milky Frosted Blown-Glass "web4tg" + Physics Stickers */}
      <HeroGlassScene />

      {/* Row 1 — Editorial 3-Column Intro Triad aligned to 3x3 Blueprint Grid */}
      <div className="relative z-10 grid grid-cols-1 gap-6 px-5 pt-20 md:grid-cols-3 md:gap-0 md:px-6 md:pt-24 lg:px-14 lg:pt-28 pointer-events-none">
        <div className="pr-4">
          <p className="text-[15px] md:text-[18px] lg:text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
            Telegram Mini Apps
            <br />
            для бизнеса в СНГ
          </p>
        </div>

        <div className="hidden md:block px-4">
          <p className="font-mono text-[11px] lg:text-[12px] leading-[1.6] text-[var(--ink-secondary)]">
            <ScrambleText text="Проектируем системы." speedMs={22} />
            <br />
            <ScrambleText text="Собираем со вкусом." speedMs={26} />
          </p>
        </div>

        <div className="md:pl-4">
          <p className="font-mono text-[11px] lg:text-[12px] leading-[1.65] text-[var(--ink-secondary)] max-w-[38ch]">
            Разрабатываем магазины одежды, кроссовок, техники Apple, салоны красоты и B2B-сервисы внутри Telegram{' '}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playTick(true);
                onQuickDemo();
              }}
              onMouseEnter={() => setCursor('demo', 'ОТКРЫТЬ 3D ДЕМО')}
              onMouseLeave={() => setCursor('sticker', 'КЛИК · 3D СТИКЕР')}
              title="Открыть живое демо-приложение"
              className="pointer-events-auto inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded-[2px] bg-[var(--ink)] text-[var(--surface-card-solid)] hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)] transition-colors cursor-pointer align-baseline text-[10px] tracking-[0.06em]"
            >
              ■■■■■■
            </button>{' '}
            за 7–14 дней — с прямыми оплатами СБП, ЮKassa и 0% комиссии маркетплейсов.
          </p>
        </div>
      </div>

      {/* Center spacer with subtle interaction prompt */}
      <div className="relative z-10 flex-1 flex items-end justify-center pb-4 pointer-events-none">
        <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-[var(--accent)]" />
          Кликните в любом месте — стикеры преломляются в 3D-стекле
        </span>
      </div>

      {/* Bottom Row — Monumental Reference-Matched Display Statement + CTAs */}
      <div className="relative z-10 grid grid-cols-1 items-end gap-6 px-5 pb-14 md:grid-cols-12 md:px-6 md:pb-16 lg:px-14 lg:pb-16 pointer-events-none">
        <div className="md:col-span-8">
          <h1 className="font-display text-[clamp(1.7rem,4.3vw,3.95rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
            СОЗДАЁМ
            <br />
            МАГАЗИНЫ И СЕРВИСЫ
            <br />
            ВНУТРИ TELEGRAM
          </h1>
        </div>

        <div className="md:col-span-4 flex flex-wrap md:justify-end items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playTick(true);
              onQuickDemo();
            }}
            onMouseEnter={() => setCursor('demo', '13 ЖИВЫХ ДЕМО')}
            onMouseLeave={() => setCursor('sticker', 'КЛИК · 3D СТИКЕР')}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--surface-card-solid)] hover:bg-[var(--accent)] hover:text-white transition-all duration-200 cursor-pointer shadow-lg"
          >
            <span>Смотреть 13 демо</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>

          <a
            href={STUDIO_CONTACTS.telegramManager}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playTick(true)}
            onMouseEnter={() => setCursor('cta', 'TELEGRAM @WEB4TGS')}
            onMouseLeave={() => setCursor('sticker', 'КЛИК · 3D СТИКЕР')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-card)] px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink)] backdrop-blur-md hover:border-[var(--accent)] hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)] transition-all duration-200"
          >
            <span>Обсудить</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
