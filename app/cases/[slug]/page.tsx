import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { FLAGSHIP_DEMOS, getCaseBySlug, STUDIO_CONTACTS } from '@/data/projects';

export function generateStaticParams() {
  return FLAGSHIP_DEMOS.map((d) => ({ slug: d.caseSlug || d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return { title: 'Направление не найдено — WEB4TG' };
  return {
    title: `${item.title} в Telegram — WEB4TG Studio`,
    description: item.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getCaseBySlug(slug);
  if (!demo) notFound();

  const currentIdx = FLAGSHIP_DEMOS.findIndex(
    (d) => (d.caseSlug || d.slug) === (demo.caseSlug || demo.slug)
  );
  const nextDemo = FLAGSHIP_DEMOS[(currentIdx + 1) % FLAGSHIP_DEMOS.length];

  return (
    <main id="main-content" className="relative z-10 min-h-screen bg-[var(--surface)] pt-24 pb-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="mb-10 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
          <Link
            href="/#showcase"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Все направления</span>
          </Link>
          <span className="rounded-[3px] bg-[var(--tag-bg)] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--tag-ink)]">
            {demo.categoryLabel}
          </span>
        </div>

        <header className="mb-12">
          <h1 className="font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
            {demo.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] md:text-[19px] leading-relaxed text-[var(--ink-secondary)]">
            {demo.tagline}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[var(--border-hairline)] py-6 max-w-2xl">
            {demo.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-2xl md:text-3xl font-bold text-[var(--ink)] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Real Captured App Screens (Clean iPhone Presentation + Direct Live App Launch) */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            {demo.screens.map((scr) => (
              <div key={scr.src} className="flex flex-col items-center gap-2.5 w-full">
                <div className="w-full max-w-[300px] aspect-[390/844] overflow-hidden rounded-[36px] border-[7px] border-[#14171f] bg-white shadow-[0_28px_70px_-20px_rgba(15,23,42,0.3)]">
                  <img
                    src={scr.src}
                    alt={`${demo.title} — ${scr.label}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  {scr.label}
                </span>
              </div>
            ))}

            <a
              href={demo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--surface-card-solid)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <span>Открыть живое приложение</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Editorial Architecture Breakdown */}
          <div className="lg:col-span-7 space-y-10">
            {demo.architectureNotes && (
              <>
                <section>
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2.5">
                    01 · ЗАДАЧА БИЗНЕСА
                  </h2>
                  <p className="text-[16px] leading-[1.7] text-[var(--ink)]">
                    {demo.architectureNotes.challenge}
                  </p>
                </section>

                <section>
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2.5">
                    02 · ИНЖЕНЕРНОЕ РЕШЕНИЕ
                  </h2>
                  <p className="text-[16px] leading-[1.7] text-[var(--ink)]">
                    {demo.architectureNotes.solution}
                  </p>
                </section>

                <section>
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3.5">
                    03 · ПУТЬ ПОКУПАТЕЛЯ В TELEGRAM
                  </h2>
                  <ol className="space-y-3 border-l border-[var(--border-strong)] pl-5">
                    {demo.architectureNotes.userFlow.map((step, i) => (
                      <li key={step} className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                        <span className="font-mono text-[11px] font-semibold text-[var(--ink)] mr-2">
                          0{i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </section>

                <section>
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                    04 · КЛЮЧЕВЫЕ ВОЗМОЖНОСТИ И СТЕК
                  </h2>
                  <ul className="space-y-2 mb-5">
                    {demo.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[14px] text-[var(--ink)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {demo.architectureNotes.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[3px] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              </>
            )}

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-8">
              <a
                href={STUDIO_CONTACTS.telegramManager}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--surface-card-solid)] hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                <span>Заказать такое приложение</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/#spec"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
              >
                <span>Собрать расчёт в чеке</span>
              </Link>
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col gap-6 border-t border-[var(--border-strong)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
            СРОК ЗАПУСКА: {demo.launchDays} · ОТ {demo.basePriceRub.toLocaleString('ru-RU')} ₽
          </div>

          {nextDemo && (
            <Link
              href={`/cases/${nextDemo.caseSlug || nextDemo.slug}`}
              className="group inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Следующее направление: {nextDemo.title}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </footer>
      </div>
    </main>
  );
}
