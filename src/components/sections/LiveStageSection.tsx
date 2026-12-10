'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import { ArrowUpRight, ExternalLink, CheckCircle2, Rotate3d, Layers } from 'lucide-react';
import { MINI_APP_DEMOS, STUDIO_CONTACTS } from '@/data/projects';
import { useStudio } from '@/lib/studio-context';
import { soundEngine } from '@/lib/sound-engine';

const DeviceStageScene = dynamic(
  () => import('@/components/webgl/DeviceStageScene').then((m) => m.DeviceStageScene),
  { ssr: false }
);

export function LiveStageSection({
  activeSlug,
  onChangeSlug,
}: {
  activeSlug: string;
  onChangeSlug: (slug: string) => void;
}) {
  const { setCursor } = useStudio();
  const [screenIndex, setScreenIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | 'flat'>('3d');

  const demo = MINI_APP_DEMOS.find((d) => d.slug === activeSlug) || MINI_APP_DEMOS[0];

  useEffect(() => {
    setScreenIndex(0);
  }, [activeSlug]);

  const currentScreen = demo.screens[screenIndex] || demo.screens[0];

  return (
    <section
      id="stage"
      className="relative z-10 overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--canvas-soft)] py-24 md:py-32 lg:py-40"
    >
      {/* Daylight Concentric Architectural Ellipses */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {[0, 1, 2, 3, 4].map((ring) => (
          <div
            key={ring}
            className="absolute rounded-full border border-[var(--accent)]/14"
            style={{
              width: `${460 + ring * 185}px`,
              height: `${210 + ring * 82}px`,
              transform: `rotate(${-6 + ring * 2.5}deg)`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 px-5 md:px-6 lg:px-14">
        {/* Top Row — Title + Clean Niche Switcher */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 mb-12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              [ 03 · 3D-СТЕНД РЕАЛЬНЫХ ЭКРАНОВ ]
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold uppercase leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              ИНТЕРФЕЙСЫ
              <br />
              В ДЕТАЛЯХ
            </h2>
          </div>

          <div className="md:col-span-2 md:pl-4 flex flex-col justify-end">
            <div className="flex flex-wrap gap-1.5">
              {MINI_APP_DEMOS.slice(0, 9).map((item) => {
                const active = item.slug === demo.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(false);
                      onChangeSlug(item.slug);
                    }}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--surface-card-solid)] shadow-sm'
                        : 'border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:border-[var(--ink)]'
                    }`}
                  >
                    {item.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Split Stage: 3D Titanium iPhone with Real App Screens + Architectural Spec */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              className="relative flex h-[620px] sm:h-[670px] w-full items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-card)]/65 backdrop-blur-sm shadow-[var(--shadow-studio)] overflow-hidden"
              onMouseEnter={() => setCursor('orbit', '3D СЦЕНА')}
              onMouseLeave={() => setCursor('default')}
            >
              {/* Top Mode Controls */}
              <div className="absolute top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card-solid)] p-1 shadow-xs">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(false);
                      setViewMode('3d');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      viewMode === '3d'
                        ? 'bg-[var(--ink)] text-[var(--surface-card-solid)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Rotate3d className="h-3 w-3" />
                    3D-iPhone
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(false);
                      setViewMode('flat');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      viewMode === 'flat'
                        ? 'bg-[var(--ink)] text-[var(--surface-card-solid)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    Крупно 1:1
                  </button>
                </div>

                {/* Screen switcher when multiple real screens exist for this app */}
                {demo.screens.length > 1 && (
                  <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card-solid)] p-1">
                    {demo.screens.map((scr, idx) => (
                      <button
                        key={scr.label}
                        type="button"
                        onClick={() => {
                          soundEngine.playTick(false);
                          setScreenIndex(idx);
                        }}
                        className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                          screenIndex === idx
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {scr.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 3D Titanium iPhone displaying the REAL screenshot texture */}
              {viewMode === '3d' ? (
                <div className="absolute inset-0">
                  <DeviceStageScene demo={demo} screenIndex={screenIndex} />
                </div>
              ) : (
                <div className="relative z-20 mt-8 flex h-[540px] w-[262px] flex-col overflow-hidden rounded-[36px] border-[7px] border-[#14171f] bg-white shadow-[0_32px_70px_-18px_rgba(15,23,42,0.34)]">
                  <img
                    src={currentScreen.src}
                    alt={`${demo.title} — ${currentScreen.label}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}

              {/* Bottom Direct Live Launch Pill (opens real working app cleanly without CSP block!) */}
              <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
                <a
                  href={demo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playTick(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--surface-card-solid)] shadow-lg hover:bg-[var(--accent)] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Открыть живое приложение</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Active Niche Architectural Spec */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:pl-6">
            <div>
              <span className="inline-block rounded-[3px] bg-[var(--tag-bg)] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--tag-ink)]">
                {demo.categoryLabel}
              </span>
              <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-[var(--ink)]">
                {demo.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {demo.summary}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-y border-[var(--border-hairline)] py-5">
              {demo.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-xl md:text-2xl font-bold text-[var(--ink)] tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-2.5">
              {demo.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-[14px] text-[var(--ink)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#spec"
                onClick={() => soundEngine.playTick(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--surface-card-solid)] hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                <span>Рассчитать такой проект</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={STUDIO_CONTACTS.telegramBot}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-card)] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
              >
                <span>Витрина в Telegram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
