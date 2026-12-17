import { BRAND_LINKS } from '../content/site';

const SOCIALS = [
  { label: 'Telegram-канал', handle: '@DIAMONDPRIVE2026', href: BRAND_LINKS.telegramChannel },
  { label: 'Бот расчёта', handle: '@diamondprive_ai', href: BRAND_LINKS.telegramBot },
  { label: 'ВКонтакте', handle: 'vk.ru/diamondprive_ru', href: BRAND_LINKS.vk },
  { label: 'Pinterest', handle: '@diamondprive_ru', href: BRAND_LINKS.pinterest },
  { label: 'Rutube', handle: 'Канал бренда', href: BRAND_LINKS.rutube },
  { label: 'Дзен', handle: 'dzen.ru/diamondprive_ru', href: BRAND_LINKS.dzen },
  { label: 'YouTube Shorts', handle: '@diamondprive_ru', href: BRAND_LINKS.youtube },
  { label: 'Instagram', handle: '@diamondprive_ru', href: BRAND_LINKS.instagram },
  { label: 'TikTok', handle: '@diamondprive.brand', href: BRAND_LINKS.tiktok },
];

export function Footer() {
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
    </footer>
  );
}
