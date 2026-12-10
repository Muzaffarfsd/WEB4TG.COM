'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FLAGSHIP_DEMOS, MINI_APP_DEMOS, MiniAppDemo } from '@/data/projects';
import { useStudio } from '@/lib/studio-context';
import { soundEngine } from '@/lib/sound-engine';

interface ShowcaseCardProps {
  demo: MiniAppDemo;
  className?: string;
  aspectClass: string;
  dualPhones?: boolean;
  onSelectForStage: (slug: string) => void;
}

/**
 * Clean 2026 Editorial Showcase Card displaying REAL mobile screens from w4tg.up.railway.app
 * inside crisp iPhone frames on pure gallery backgrounds (zero water/glass-cube clichés, zero neon).
 */
function RealAppShowcaseCard({
  demo,
  className = '',
  aspectClass,
  dualPhones = false,
  onSelectForStage,
}: ShowcaseCardProps) {
  const { setCursor } = useStudio();
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const primaryScreen = demo.screens[0];
  const secondaryScreen = demo.screens[1] || demo.screens[0];

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 12, y: ny * 12 });
  };

  return (
    <article
      className={`group flex flex-col ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        setCursor('case', 'КЕЙС + ДЕМО ↗');
        soundEngine.playTick(false);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
        setCursor('default');
      }}
      onMouseMove={onMove}
    >
      {/* Pure Gallery Stage hosting REAL Phone Screens + subtle matching 3D prop */}
      <div
        className={`relative flex w-full ${aspectClass} items-center justify-center overflow-hidden rounded-[8px] border border-[var(--border-hairline)] shadow-[var(--shadow-studio)] transition-all duration-500 group-hover:border-[var(--border-strong)]`}
        style={{ backgroundColor: demo.cardBg }}
      >
        {/* Subtle architectural hairline inside card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: demo.cardDark
              ? 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)'
              : 'radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Real iPhone Composition (Dual angled screens for wide cards, Single hero screen for tall cards) */}
        <div className="relative z-10 flex h-full w-full items-center justify-center px-6 pt-12 pb-6">
          {dualPhones && demo.screens.length > 1 ? (
            <div className="relative flex h-full items-center justify-center gap-5 md:gap-8">
              <div
                className="relative h-[92%] aspect-[390/844] overflow-hidden rounded-[26px] border-[5px] border-[#111318] bg-white shadow-[0_24px_54px_-14px_rgba(15,23,42,0.28)] transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: hovered
                    ? `translate3d(${-tilt.x * 0.5}px, ${-8 - tilt.y * 0.4}px, 0) rotate(-2deg)`
                    : 'translate3d(0, 6px, 0) rotate(-1.5deg)',
                }}
              >
                <img
                  src={primaryScreen.src}
                  alt={`${demo.title} — ${primaryScreen.label}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div
                className="relative hidden sm:block h-[88%] aspect-[390/844] overflow-hidden rounded-[26px] border-[5px] border-[#111318] bg-white shadow-[0_24px_54px_-14px_rgba(15,23,42,0.24)] transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: hovered
                    ? `translate3d(${tilt.x * 0.6}px, ${8 + tilt.y * 0.4}px, 0) rotate(2deg)`
                    : 'translate3d(0, 18px, 0) rotate(1.5deg)',
                }}
              >
                <img
                  src={secondaryScreen.src}
                  alt={`${demo.title} — ${secondaryScreen.label}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <div
              className="relative h-[92%] aspect-[390/844] overflow-hidden rounded-[26px] border-[5px] border-[#111318] bg-white shadow-[0_26px_58px_-16px_rgba(15,23,42,0.3)] transition-transform duration-500 ease-out will-change-transform"
              style={{
                transform: hovered
                  ? `translate3d(${-tilt.x * 0.45}px, ${-6 - tilt.y * 0.45}px, 0) scale(1.03)`
                  : 'translate3d(0, 4px, 0) scale(1)',
              }}
            >
              <img
                src={primaryScreen.src}
                alt={demo.title}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}

          {/* Subtle matching 3D product object beside phone (per TASTE.md) */}
          <img
            src={demo.stickerAsset}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute right-4 bottom-4 h-20 w-20 md:h-24 md:w-24 object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.18)] transition-transform duration-500 ease-out"
            style={{
              transform: hovered
                ? `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.9}px, 0) scale(1.06)`
                : 'translate3d(0,0,0) scale(1)',
            }}
          />
        </div>

        {/* Clean Monochrome Category Tag Top-Left (Zero Neon!) */}
        <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5">
          <span className="rounded-[2px] bg-[var(--accent-lime)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-lime-ink)]">
            {demo.categoryLabel}
          </span>
        </div>

        {/* Quick 3D Preview Button Bottom-Left */}
        <div className="absolute bottom-3.5 left-3.5 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              soundEngine.playTick(true);
              onSelectForStage(demo.slug);
            }}
            className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer shadow-sm ${
              demo.cardDark
                ? 'bg-white text-[#0B0D12] hover:bg-[#38BDF8] hover:text-white'
                : 'bg-white text-[#0B0D12] border border-black/10 hover:bg-[#0B0D12] hover:text-white'
            }`}
          >
            Смотреть в 3D →
          </button>
        </div>

        <Link
          href={`/cases/${demo.caseSlug || demo.slug}`}
          aria-label={`Открыть разбор: ${demo.title}`}
          className="absolute inset-0 z-10"
        />
      </div>

      {/* Editorial Caption Row */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-3.5">
        <div>
          <Link
            href={`/cases/${demo.caseSlug || demo.slug}`}
            className="inline-flex items-center gap-1.5 font-sans text-[17px] md:text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            <span>{demo.title}</span>
            <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
          </Link>
          <p className="mt-1 text-[13px] leading-snug text-[var(--ink-secondary)] max-w-[44ch]">
            {demo.tagline}
          </p>
        </div>
        <div className="shrink-0 text-right font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          <div>{demo.launchDays}</div>
          <div className="text-[var(--ink)] font-semibold">{demo.metrics[0]?.value}</div>
        </div>
      </div>
    </article>
  );
}

export function ShowcaseGridSection({
  onSelectForStage,
}: {
  onSelectForStage: (slug: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | 'shop' | 'service' | 'b2b'>('all');
  const [odezhda, krossovki, apple, salon, kosmetika, b2b] = FLAGSHIP_DEMOS;

  const filteredAll =
    filter === 'all' ? MINI_APP_DEMOS : MINI_APP_DEMOS.filter((d) => d.category === filter);

  return (
    <section
      id="showcase"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--surface)] py-24 md:py-32 lg:py-40"
    >
      <div className="px-5 md:px-6 lg:px-14">
        {/* Section Header — fixed typography with ZERO orphan dash */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 mb-16 md:mb-24">
          <div className="pr-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              [ 02 · РЕАЛЬНЫЕ ПРИЛОЖЕНИЯ ]
            </span>
          </div>
          <div className="md:col-span-2 md:pl-4">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-bold uppercase leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              НАШИ ПРИЛОЖЕНИЯ
              <br />
              ДЛЯ БИЗНЕСА В СНГ
            </h2>
            <p className="mt-4 max-w-xl text-[14px] md:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              Настоящие рабочие экраны наших Telegram Mini Apps — от магазинов одежды, кроссовок и техники Apple
              до салонов красоты, косметики и B2B-закупок.
            </p>
          </div>
        </div>

        {/* Row 1: Editorial index col + Wide Dual-Screen Clothing Store */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 mb-16 md:mb-24 items-end">
          <div className="hidden md:flex flex-col justify-between h-full py-2 pr-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)] space-y-2.5">
              <div className="text-[var(--ink)] font-semibold">КЛЮЧЕВЫЕ НИШИ</div>
              <div>01 / МАГАЗИН ОДЕЖДЫ</div>
              <div>02 / КРОССОВКИ И ОБУВЬ</div>
              <div>03 / ТЕХНИКА APPLE</div>
              <div>04 / САЛОН КРАСОТЫ</div>
              <div>05 / КОСМЕТИКА И УХОД</div>
              <div>06 / ОПТ И БАЙЕР СНГ</div>
            </div>
            <div className="font-mono text-[10px] text-[var(--ink-muted)] border-l border-[var(--border-strong)] pl-3 leading-relaxed">
              Все экраны сняты напрямую с наших живых приложений. Кликните на любую карточку, чтобы открыть
              полный разбор и перейти в рабочее демо.
            </div>
          </div>

          {odezhda && (
            <RealAppShowcaseCard
              demo={odezhda}
              className="md:col-span-2"
              aspectClass="aspect-[16/10]"
              dualPhones
              onSelectForStage={onSelectForStage}
            />
          )}
        </div>

        {/* Row 2: Staggered Sneakers + Apple Tech (dual screens on dark gallery surface!) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 mb-16 md:mb-24 items-start">
          {krossovki && (
            <RealAppShowcaseCard
              demo={krossovki}
              className="md:col-span-6 lg:col-span-5"
              aspectClass="aspect-[16/12]"
              onSelectForStage={onSelectForStage}
            />
          )}
          {apple && (
            <RealAppShowcaseCard
              demo={apple}
              className="md:col-span-6 lg:col-span-6 lg:col-start-7 md:mt-16"
              aspectClass="aspect-[16/11]"
              dualPhones
              onSelectForStage={onSelectForStage}
            />
          )}
        </div>

        {/* Row 3: Tall Editorial Trio (Салон красоты · Косметика · B2B Опт и Байер) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 mb-20 md:mb-28 items-start">
          {salon && (
            <RealAppShowcaseCard
              demo={salon}
              aspectClass="aspect-[4/5]"
              onSelectForStage={onSelectForStage}
            />
          )}
          {kosmetika && (
            <RealAppShowcaseCard
              demo={kosmetika}
              className="md:mt-12"
              aspectClass="aspect-[4/5]"
              onSelectForStage={onSelectForStage}
            />
          )}
          {b2b && (
            <RealAppShowcaseCard
              demo={b2b}
              className="md:mt-24"
              aspectClass="aspect-[4/5]"
              onSelectForStage={onSelectForStage}
            />
          )}
        </div>

        {/* Complete Index of All 13 Live Business Apps */}
        <div className="border-t border-[var(--border-strong)] pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                ПОЛНЫЙ КАТАЛОГ · 13 ГОТОВЫХ ПРИЛОЖЕНИЙ
              </span>
              <h3 className="mt-1 font-sans text-xl md:text-2xl font-semibold tracking-tight text-[var(--ink)]">
                Выберите любую нишу для просмотра
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Все (13)' },
                  { id: 'shop', label: 'Магазины (9)' },
                  { id: 'service', label: 'Услуги (2)' },
                  { id: 'b2b', label: 'B2B (2)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(false);
                    setFilter(tab.id);
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[var(--ink)] text-[var(--surface-card-solid)]'
                      : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {filteredAll.map((item, i) => (
              <div
                key={item.slug}
                className="group flex w-full flex-wrap items-center justify-between gap-3 py-3.5 transition-colors hover:bg-[var(--surface-muted)] px-2 md:px-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(true);
                    onSelectForStage(item.slug);
                  }}
                  className="flex items-center gap-4 min-w-[200px] text-left cursor-pointer"
                >
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums w-6">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-[15px] md:text-[16px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </span>
                </button>

                <span className="hidden lg:inline font-sans text-[13px] text-[var(--ink-secondary)] flex-1 max-w-lg truncate">
                  {item.tagline}
                </span>

                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="hidden sm:inline text-[var(--ink-muted)] tabular-nums">
                    {item.launchDays}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(true);
                      onSelectForStage(item.slug);
                    }}
                    className="rounded-full border border-[var(--border-hairline)] px-3 py-1 text-[10px] uppercase text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
                  >
                    3D-обзор
                  </button>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    ОТКРЫТЬ <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
