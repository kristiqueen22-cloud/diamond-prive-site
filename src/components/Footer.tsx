import { useState } from 'react';
import { BRAND_LINKS } from '../content/site';
import { LegalModal, type LegalDocType } from './LegalModal';

const SOCIALS = [
  { label: 'Telegram-канал', handle: '@DIAMONDPRIVE2026', href: BRAND_LINKS.telegramChannel },
  { label: 'Бот расчёта', handle: '@diamondprive_ai', href: BRAND_LINKS.telegramBot },
  { label: 'ВКонтакте', handle: 'vk.ru/diamondprive_ru', href: BRAND_LINKS.vk },
  { label: 'Pinterest', handle: '@diamondprive_ru', href: BRAND_LINKS.pinterest },
  { label: 'Rutube', handle: 'Канал бренда', href: BRAND_LINKS.rutube },
  { label: 'Дзен', handle: 'dzen.ru/diamondprive_ru', href: BRAND_LINKS.dzen },
  { label: 'YouTube Shorts', handle: '@diamondprive_ru', href: BRAND_LINKS.youtube },
  { label: 'Instagram*', handle: '@diamondprive_ru', href: BRAND_LINKS.instagram },
  { label: 'TikTok', handle: '@diamondprive.brand', href: BRAND_LINKS.tiktok },
];

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <footer
      className="border-t py-14"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-5 sm:px-10 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <img
            src="./images/brand-logo.png"
            alt="DIAMOND PRIVÉ"
            className="h-12 w-12 rounded-full object-cover ring-1 ring-[var(--line-strong)]"
          />
          <div>
            <p className="font-display text-xl tracking-[0.2em] text-[var(--ink)]">
              DIAMOND PRIVÉ
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Золото 14K / 18K · Платина Pt950 · Natural (GIA) &amp; Lab-Grown (IGI)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group text-xs transition-colors"
            >
              <span className="font-editorial block text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                {s.label}
              </span>
              <span className="mt-0.5 block text-[var(--ink)] group-hover:text-[var(--accent)]">
                {s.handle}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div
        className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t px-5 pt-6 text-[11px] leading-relaxed text-[var(--ink-muted)] sm:flex-row sm:items-end sm:justify-between sm:px-10"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="space-y-1">
          <p>
            Изображения представлены как образцы ювелирного исполнения. Информация на сайте носит справочный характер и не является публичной офертой (ст. 437 ГК РФ).
          </p>
          <p>
            * Instagram принадлежит компании Meta, признанной экстремистской организацией и запрещённой на территории РФ.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-5">
          <button
            type="button"
            data-testid="legal-privacy-btn"
            onClick={() => setLegalDoc('privacy')}
            className="border-b border-[var(--line)] pb-0.5 transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
          >
            Политика конфиденциальности
          </button>
          <button
            type="button"
            data-testid="legal-terms-btn"
            onClick={() => setLegalDoc('terms')}
            className="border-b border-[var(--line)] pb-0.5 transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
          >
            Условия заказа
          </button>
        </div>
      </div>

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
}
