'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowUpRight, Send } from 'lucide-react';
import { STUDIO_CONTACTS } from '@/data/projects';
import { useStudio } from '@/lib/studio-context';
import { soundEngine } from '@/lib/sound-engine';

const FinaleGlassScene = dynamic(
  () => import('@/components/webgl/FinaleGlassScene').then((m) => m.FinaleGlassScene),
  { ssr: false }
);

export function FinaleSection() {
  const { setCursor } = useStudio();

  return (
    <footer
      id="finale"
      className="relative z-10 flex min-h-[92svh] w-full flex-col justify-between overflow-hidden border-t border-[var(--border-hairline)]"
    >
      {/* Full-bleed Inflatable 3D Blown-Glass Finale Scene */}
      <FinaleGlassScene />

      {/* Top Spacer / Kicker */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-24 md:px-6 lg:px-14">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
          [ 05 · ЗАПУСК ЗА 7–14 ДНЕЙ ]
        </span>
        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
          ПЕРВОЕ ДЕМО — ЧЕРЕЗ 3 ДНЯ
        </span>
      </div>

      {/* Center Staggered Monumental Editorial Statement Overlaid on 3D Glass */}
      <div className="relative z-10 px-5 py-12 md:px-6 lg:px-14">
        <h2 className="font-display text-[clamp(2rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-[var(--ink)] max-w-5xl">
          ЗАПУСТИМ ВАШ
          <br />
          <span className="inline-block md:ml-[12%]">БИЗНЕС В</span>
          <br />
          TELEGRAM
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={STUDIO_CONTACTS.telegramManager}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playGlassChime(1.0)}
            onMouseEnter={() => setCursor('cta', 'НАПИСАТЬ @WEB4TGS')}
            onMouseLeave={() => setCursor('default')}
            className="inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-4 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--surface-card-solid)] shadow-xl hover:bg-[var(--accent)] hover:text-white transition-all"
          >
            <Send className="h-4 w-4" />
            <span>Написать в Telegram</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={STUDIO_CONTACTS.telegramBot}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setCursor('demo', 'ВИТРИНА-БОТ')}
            onMouseLeave={() => setCursor('default')}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-card)]/90 px-6 py-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--ink)] backdrop-blur-md hover:bg-[var(--accent-lime)] hover:text-[var(--accent-lime-ink)] hover:border-transparent transition-all"
          >
            <span>Витрина 13 демо в боте</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Bottom Editorial Meta Row (cleanly clears fixed bottom HUD) */}
      <div className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--surface-card)]/45 backdrop-blur-md px-5 pt-6 pb-16 md:px-6 lg:px-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between font-mono text-[11px] uppercase tracking-[0.08em]">
          <div className="space-y-1.5">
            <a
              href={`mailto:${STUDIO_CONTACTS.email}`}
              className="block font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              {STUDIO_CONTACTS.email}
            </a>
            <div className="text-[var(--ink-muted)]">
              WEB4TG STUDIO © {new Date().getFullYear()} ·{' '}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--ink)]">
                Конфиденциальность
              </Link>{' '}
              ·{' '}
              <Link href="/terms" className="underline underline-offset-2 hover:text-[var(--ink)]">
                Условия
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[var(--ink)]">
            <a
              href={STUDIO_CONTACTS.telegramChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors"
            >
              TELEGRAM ↗
            </a>
            <a
              href={STUDIO_CONTACTS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors"
            >
              INSTAGRAM ↗
            </a>
            <a
              href={STUDIO_CONTACTS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors"
            >
              TIKTOK ↗
            </a>
            <a
              href={STUDIO_CONTACTS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors"
            >
              YOUTUBE ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
