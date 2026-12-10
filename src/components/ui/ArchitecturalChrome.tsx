'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStudio, THEME_META } from '@/lib/studio-context';
import { ScrambleText } from './ScrambleText';
import { soundEngine } from '@/lib/sound-engine';

const SPINNER_FRAMES = ['|', '/', '—', '\\'];

export function ArchitecturalChrome() {
  const pathname = usePathname();
  const { theme, cycleTheme, soundOn, toggleSound, cursorIntent, cursorLabel } = useStudio();

  const [coords, setCoords] = useState({ x: 640, y: 400 });
  const [clock, setClock] = useState('12:00');
  const [spinnerIdx, setSpinnerIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const pointerPos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('ru-RU', {
          timeZone: 'Europe/Moscow',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setClock(fmt);
      } catch {
        setClock('12:00');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!soundOn) return;
    const id = window.setInterval(() => {
      setSpinnerIdx((i) => (i + 1) % SPINNER_FRAMES.length);
    }, 180);
    return () => window.clearInterval(id);
  }, [soundOn]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerPos.current.tx = e.clientX;
      pointerPos.current.ty = e.clientY;
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let raf = 0;
    const tick = () => {
      pointerPos.current.x += (pointerPos.current.tx - pointerPos.current.x) * 0.22;
      pointerPos.current.y += (pointerPos.current.ty - pointerPos.current.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pointerPos.current.x}px, ${pointerPos.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const pad4 = (n: number) => String(Math.max(0, Math.min(9999, n))).padStart(4, '0');
  const isHome = pathname === '/';

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    soundEngine.playTick(false);
    if (!isHome) {
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Persistent 3x3 Architectural Blueprint Grid with + Crosshairs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[4] hidden md:block">
        <div className="relative h-full w-full px-6 lg:px-14">
          <div className="absolute inset-y-0 left-6 lg:left-14 w-px bg-[var(--grid-line)]" />
          <div className="absolute inset-y-0 left-1/3 w-px bg-[var(--grid-line)]" />
          <div className="absolute inset-y-0 left-2/3 w-px bg-[var(--grid-line)]" />
          <div className="absolute inset-y-0 right-6 lg:right-14 w-px bg-[var(--grid-line)]" />
          <div className="absolute inset-x-0 top-1/3 h-px bg-[var(--grid-line)]" />
          <div className="absolute inset-x-0 top-2/3 h-px bg-[var(--grid-line)]" />

          {(['left-1/3', 'left-2/3'] as const).map((xCls) =>
            (['top-1/3', 'top-2/3'] as const).map((yCls) => (
              <span
                key={`${xCls}-${yCls}`}
                className={`absolute ${xCls} ${yCls} -translate-x-1/2 -translate-y-1/2 select-none font-mono text-[11px] leading-none text-[var(--grid-cross)]`}
              >
                +
              </span>
            ))
          )}
        </div>
      </div>

      {/* Fixed Top Navigation HUD */}
      <header
        role="banner"
        className={`fixed inset-x-0 top-0 z-50 px-5 py-3.5 md:px-6 lg:px-14 lg:py-4 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--surface)]/82 backdrop-blur-md border-b border-[var(--border-hairline)]'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => soundEngine.playTick(false)}
            className="inline-flex items-center gap-2 font-display text-[13px] md:text-[14px] font-extrabold tracking-[0.04em] uppercase text-[var(--ink)] hover:opacity-75 transition-opacity"
          >
            <ScrambleText text="WEB4TG.COM" triggerKey={pathname} />
          </Link>

          <nav aria-label="Основная навигация" className="hidden md:flex items-center gap-1 lg:gap-4">
            <button type="button" onClick={() => scrollTo('showcase')} className="hud-btn">
              ВИТРИНА
            </button>
            <button type="button" onClick={() => scrollTo('stage')} className="hud-btn">
              3D-ДЕМО
            </button>
            <button type="button" onClick={() => scrollTo('spec')} className="hud-btn">
              РАСЧЁТ
            </button>
            <button type="button" onClick={() => scrollTo('finale')} className="hud-btn">
              КОНТАКТ
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              className="hud-btn"
              title={`Тема: ${THEME_META[theme].label}`}
              aria-label={`Сменить тему, сейчас: ${THEME_META[theme].label}`}
            >
              <span>ТЕМА[{THEME_META[theme].code}]</span>
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="hud-btn"
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Выключить звук' : 'Включить звук'}
            >
              <span>ЗВУК[{soundOn ? SPINNER_FRAMES[spinnerIdx] : '·'}]</span>
            </button>
          </nav>

          <div className="flex md:hidden items-center gap-1.5">
            <button type="button" onClick={cycleTheme} className="hud-btn text-[10px]">
              [{THEME_META[theme].code}]
            </button>
            <button type="button" onClick={toggleSound} className="hud-btn text-[10px]">
              [{soundOn ? SPINNER_FRAMES[spinnerIdx] : '·'}]
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="hud-btn text-[10px] border-[var(--border-strong)]"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? 'ЗАКРЫТЬ' : 'МЕНЮ'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--canvas)]/95 backdrop-blur-xl px-6 pt-24 pb-16 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {[
              { id: 'showcase', label: '01 · ВИТРИНА НИШ' },
              { id: 'stage', label: '02 · 3D-ДЕМО ПРИЛОЖЕНИЙ' },
              { id: 'spec', label: '03 · ЧЕК-КОНФИГУРАТОР' },
              { id: 'finale', label: '04 · ОБСУДИТЬ ПРОЕКТ' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-left font-display text-2xl font-bold uppercase tracking-tight text-[var(--ink)] py-2 border-b border-[var(--border-hairline)]"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="font-mono text-xs text-[var(--ink-muted)] flex items-center justify-between">
            <span>TELEGRAM MINI APPS · СНГ</span>
            <span>@WEB4TGS</span>
          </div>
        </div>
      )}

      {/* Fixed Bottom Telemetry HUD */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-5 py-3.5 md:px-6 lg:px-14 lg:py-4"
      >
        <div className="flex items-center justify-between font-mono text-[10px] md:text-[11px] tracking-[0.08em] uppercase text-[var(--ink-secondary)] tabular-nums">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)] ring-2 ring-[var(--ink)]/15" />
            <span>MSK+3 СНГ {clock}</span>
          </div>

          <div className="hidden sm:block text-[var(--ink)]/85">
            {pad4(coords.x)} X {pad4(coords.y)} Y
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[10px] text-[var(--ink-muted)]">13 LIVE APPS</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              className="text-[var(--ink)]"
            >
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4.2" ry="9" />
              <line x1="3" y1="12" x2="21" y2="12" />
            </svg>
          </div>
        </div>
      </div>

      {/* Custom Precision Acid-Lime Square / Tag Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden lg:flex items-center justify-center will-change-transform"
        style={{ marginLeft: -6, marginTop: -6 }}
      >
        {cursorIntent !== 'default' ? (
          <div className="flex items-center gap-1.5 rounded-[3px] bg-[var(--accent-lime)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-lime-ink)] shadow-lg">
            <span className="h-1.5 w-1.5 bg-[var(--accent-lime-ink)]" />
            <span>{cursorLabel || 'ОТКРЫТЬ'}</span>
          </div>
        ) : (
          <div className="h-2.5 w-2.5 rounded-[1px] border border-[var(--ink)]/45 bg-[var(--accent-lime)]/85 transition-transform duration-150" />
        )}
      </div>
    </>
  );
}
