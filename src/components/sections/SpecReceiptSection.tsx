'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Send, Sparkles } from 'lucide-react';
import {
  CONFIG_NICHES,
  CONFIG_MODULES,
  CURRENCIES,
  SWISS_LEDGER_QA,
  STUDIO_CONTACTS,
} from '@/data/projects';
import { soundEngine } from '@/lib/sound-engine';

type CurrencyKey = keyof typeof CURRENCIES;

const AI_DIALOGUES = [
  {
    id: 'shop',
    tab: 'Магазин одежды / обуви',
    user: 'Есть куртка в размере L и кроссовки 42 EU? Доставите в Алматы?',
    bot: 'Да, оба товара на складе: куртка L — 24 900 ₽, кроссовки 42 EU — 14 900 ₽. Доставка CDEK в Алматы — 3 дня. Добавить набор в корзину и прислать ссылку на оплату?',
  },
  {
    id: 'apple',
    tab: 'Техника Apple',
    user: 'Подбери iPhone на 512 ГБ для съёмки и посчитай трейд-ин с 15 Pro',
    bot: 'Подойдёт iPhone 18 Pro Max 512 ГБ (титан). С учётом оценки вашего 15 Pro доплата составит 98 000 ₽. Забронировать устройство на сегодня с курьером за 2 часа?',
  },
  {
    id: 'beauty',
    tab: 'Салон красоты',
    user: 'Хочу на укладку и уход в субботу после 14:00',
    bot: 'В субботу свободны окна в 14:30 и 16:00 у топ-мастера. Длительность 90 мин, стоимость 5 400 ₽. Закрепить за вами 14:30 и прислать напоминание в Telegram?',
  },
];

export function SpecReceiptSection() {
  const [nicheId, setNicheId] = useState<string>(CONFIG_NICHES[0].id);
  const [selectedModules, setSelectedModules] = useState<string[]>(['payments', 'crm']);
  const [currency, setCurrency] = useState<CurrencyKey>('RUB');
  const [aiTab, setAiTab] = useState(0);
  const [openQa, setOpenQa] = useState<string | null>('01');

  // Inline quick submit to existing /api/contact
  const [showBriefForm, setShowBriefForm] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentOk, setSentOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const niche = CONFIG_NICHES.find((n) => n.id === nicheId) || CONFIG_NICHES[0];
  const cur = CURRENCIES[currency];

  const toggleModule = (id: string, locked?: boolean) => {
    if (locked) return;
    soundEngine.playReceiptPrint();
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const activeModules = CONFIG_MODULES.filter((m) => selectedModules.includes(m.id));
  const totalRub = niche.baseRub + activeModules.reduce((acc, m) => acc + m.priceRub, 0);
  const totalDays = niche.baseDays + activeModules.reduce((acc, m) => acc + m.daysAdd, 0);
  const prepayRub = Math.round(totalRub * 0.35);

  const fmtMoney = (rub: number) => {
    const val = Math.round((rub * cur.rate) / (currency === 'USD' ? 10 : 1000)) * (currency === 'USD' ? 10 : 1000);
    return `${val.toLocaleString('ru-RU')} ${cur.symbol}`;
  };

  const telegramDraftText = encodeURIComponent(
    `Здравствуйте! Собрал спецификацию на web4tg.com:\n• Ниша: ${niche.label}\n• Модули: ${activeModules
      .map((m) => m.label)
      .join(', ')}\n• Оценка: ${fmtMoney(totalRub)} · ~${totalDays} дней`
  );

  const handleSubmitSpec = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !contact.trim() || !email.trim()) {
      setErrorMsg('Заполните имя, Telegram/телефон и email');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: contact.trim(),
          email: email.trim(),
          description: `Спецификация с чек-конфигуратора: ${niche.label} | Модули: ${activeModules
            .map((m) => m.label)
            .join('; ')} | Итог: ${fmtMoney(totalRub)} (~${totalDays} дней)`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ошибка отправки');
      setSentOk(true);
      soundEngine.playGlassChime(1.1);
    } catch (err) {
      setErrorMsg((err as Error).message || 'Не удалось отправить заявку');
    } finally {
      setSubmitting(false);
    }
  };

  const activeAi = AI_DIALOGUES[aiTab];

  return (
    <section
      id="spec"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--surface)] py-24 md:py-32 lg:py-40"
    >
      <div className="px-5 md:px-6 lg:px-14">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 mb-14 md:mb-20">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              [ 04 · СПЕЦИФИКАЦИЯ И РАСЧЁТ ]
            </span>
          </div>
          <div className="md:col-span-2 md:pl-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.9rem)] font-bold uppercase leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              СОБЕРИТЕ СВОЙ ПРОЕКТ
              <br />
              ЗА 15 СЕКУНД
            </h2>

            {/* Currency Switcher for CIS */}
            <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1">
              {(Object.keys(CURRENCIES) as CurrencyKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(false);
                    setCurrency(key);
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                    currency === key
                      ? 'bg-[var(--ink)] text-[var(--surface-card-solid)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {CURRENCIES[key].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Configurator + Live Swiss Thermal Receipt */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left 7 cols: Tactile Niche & Module Controls */}
          <div className="lg:col-span-7 space-y-10">
            {/* Step A: Niche */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-3.5">
                ШАГ 01 · ВЫБЕРИТЕ НАПРАВЛЕНИЕ БИЗНЕСА
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CONFIG_NICHES.map((item) => {
                  const selected = item.id === nicheId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playReceiptPrint();
                        setNicheId(item.id);
                      }}
                      className={`group flex flex-col justify-between rounded-[6px] border p-3.5 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--surface-card-solid)] shadow-md'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink)] hover:border-[var(--accent)]'
                      }`}
                    >
                      <span className="font-sans text-[14px] font-semibold leading-snug">
                        {item.label}
                      </span>
                      <span
                        className={`mt-3 font-mono text-[11px] tabular-nums ${
                          selected ? 'text-[var(--accent-lime)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        от {fmtMoney(item.baseRub)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step B: Capabilities */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-3.5">
                ШАГ 02 · ПОДКЛЮЧИТЕ МОДУЛИ И AI
              </div>
              <div className="divide-y divide-[var(--border-hairline)] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                {CONFIG_MODULES.map((mod) => {
                  const active = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id, mod.includedByDefault)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--surface-muted)] cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                            active
                              ? 'border-[var(--ink)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]'
                              : 'border-[var(--border-strong)] bg-transparent'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                        <div>
                          <div className="font-sans text-[14px] font-medium text-[var(--ink)]">
                            {mod.label}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                            {mod.short}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 font-mono text-[11px] font-semibold text-[var(--ink)] tabular-nums">
                        {mod.priceRub === 0 ? 'ВКЛЮЧЕНО' : `+${fmtMoney(mod.priceRub)}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Live AI-Consultant Interactive Showcase (Clean Editorial Daylight) */}
            <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--canvas-soft)]/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  AI-КОНСУЛЬТАНТ 24/7 ВНУТРИ ПРИЛОЖЕНИЯ
                </div>
                <div className="flex flex-wrap gap-1">
                  {AI_DIALOGUES.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(false);
                        setAiTab(idx);
                      }}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
                        aiTab === idx
                          ? 'bg-[var(--ink)] text-[var(--surface-card-solid)]'
                          : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {d.tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 text-[13px] leading-relaxed">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[var(--ink)] px-4 py-2.5 text-[var(--surface-card-solid)]">
                  {activeAi.user}
                </div>
                <div className="mr-auto max-w-[90%] rounded-2xl rounded-bl-sm border border-[var(--border-hairline)] bg-[var(--surface-card-solid)] px-4 py-2.5 text-[var(--ink)] shadow-sm">
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-[var(--accent)] mb-1">
                    AI-АССИСТЕНТ · ОТВЕТ ЗА 1.2 СЕК
                  </span>
                  {activeAi.bot}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Live Swiss Thermal Spec Receipt */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="mx-auto max-w-[420px] drop-shadow-[0_26px_45px_rgba(12,32,68,0.16)]">
              <div className="receipt-edge-top w-full" />
              <div className="bg-[var(--receipt-bg)] px-6 py-6 text-[var(--receipt-ink)] font-mono">
                <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-4">
                  <div>
                    <div className="font-display text-[13px] font-extrabold tracking-wide">
                      WEB4TG STUDIO
                    </div>
                    <div className="text-[10px] text-slate-500">SPECIFICATION · СНГ 2026</div>
                  </div>
                  <div className="text-right text-[10px] text-slate-500 tabular-nums">
                    <div>№ W4-2026</div>
                    <div>ПЕРВОЕ ДЕМО: 3 ДНЯ</div>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-2.5 border-b border-dashed border-slate-300 py-4 text-[11px]">
                  <div className="flex justify-between gap-2 font-semibold">
                    <span>01. {niche.label.toUpperCase()}</span>
                    <span className="tabular-nums shrink-0">{fmtMoney(niche.baseRub)}</span>
                  </div>
                  {activeModules.map((m, idx) => (
                    <div key={m.id} className="flex justify-between gap-2 text-slate-600">
                      <span className="truncate">
                        0{idx + 2}. {m.short}
                      </span>
                      <span className="tabular-nums shrink-0">
                        {m.priceRub === 0 ? '0' : `+${fmtMoney(m.priceRub)}`}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-1.5 border-b border-dashed border-slate-300 py-4 text-[11px]">
                  <div className="flex justify-between text-slate-500">
                    <span>ОРИЕНТИРОВОЧНЫЙ СРОК</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {totalDays} ДНЕЙ
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>ПРЕДОПЛАТА ПО ДОГОВОРУ (35%)</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {fmtMoney(prepayRub)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-2">
                    <span className="text-[12px] font-bold">ИТОГО ПОД КЛЮЧ</span>
                    <span className="font-display text-xl font-extrabold tracking-tight tabular-nums">
                      {fmtMoney(totalRub)}
                    </span>
                  </div>
                </div>

                {/* Actions inside Receipt */}
                <div className="mt-5 space-y-2.5">
                  <a
                    href={`${STUDIO_CONTACTS.telegramManager}?text=${telegramDraftText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playGlassChime(1.05)}
                    className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#070B14] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#2563EB] transition-colors"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Отправить расчёт в Telegram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(false);
                      setShowBriefForm((v) => !v);
                    }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-[4px] border border-slate-300 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-800 hover:border-slate-900 transition-colors cursor-pointer"
                  >
                    {showBriefForm ? 'Скрыть форму' : 'Или оставить заявку на сайте'}
                  </button>
                </div>

                {/* Compact Inline Form wired to existing /api/contact */}
                {showBriefForm && (
                  <form onSubmit={handleSubmitSpec} className="mt-4 space-y-2.5 border-t border-dashed border-slate-300 pt-4">
                    {sentOk ? (
                      <div className="rounded bg-lime-100 px-3 py-3 text-center text-[11px] font-semibold text-slate-900">
                        Заявка и чек отправлены! Свяжемся с вами в ближайшее время.
                      </div>
                    ) : (
                      <>
                        <input
                          type="text"
                          placeholder="Ваше имя"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-[12px] font-sans text-slate-900 outline-none focus:border-blue-600"
                        />
                        <input
                          type="text"
                          placeholder="Telegram @username или телефон"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-[12px] font-sans text-slate-900 outline-none focus:border-blue-600"
                        />
                        <input
                          type="email"
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-[12px] font-sans text-slate-900 outline-none focus:border-blue-600"
                        />
                        {errorMsg && <p className="text-[10px] text-red-600">{errorMsg}</p>}
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full rounded bg-[#B7F000] py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#070B14] hover:opacity-90 disabled:opacity-50 cursor-pointer"
                        >
                          {submitting ? 'Отправляем...' : 'Подтвердить заявку'}
                        </button>
                      </>
                    )}
                  </form>
                )}

                {/* Authentic Receipt Barcode Footer */}
                <div className="mt-5 flex flex-col items-center gap-1.5 pt-2 opacity-60">
                  <div className="flex h-7 w-full items-stretch justify-center gap-[2px]">
                    {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 1, 4, 2].map(
                      (w, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-900"
                          style={{ width: `${w * 2}px` }}
                        />
                      )
                    )}
                  </div>
                  <span className="text-[9px] tracking-[0.22em] text-slate-500">
                    WEB4TG · 0% COMMISSION · 99.9% UPTIME
                  </span>
                </div>
              </div>
              <div className="receipt-edge-bottom w-full" />
            </div>
          </div>
        </div>

        {/* Ultra-Clean 1-Column Swiss Hairline Ledger (Replaces bloated agency FAQ walls) */}
        <div className="mt-20 md:mt-28 border-t border-[var(--border-strong)] pt-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              КЛЮЧЕВЫЕ УСЛОВИЯ
            </div>
            <div className="md:col-span-2 md:pl-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {SWISS_LEDGER_QA.map((item) => {
                const opened = openQa === item.code;
                return (
                  <div key={item.code}>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(false);
                        setOpenQa(opened ? null : item.code);
                      }}
                      aria-expanded={opened}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          {item.code}
                        </span>
                        <span className="font-sans text-[15px] md:text-[16px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                          {item.q}
                        </span>
                      </div>
                      <span className="font-mono text-sm text-[var(--ink-muted)]">
                        {opened ? '−' : '+'}
                      </span>
                    </button>
                    {opened && (
                      <p className="pb-4 pl-9 pr-4 text-[14px] leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
