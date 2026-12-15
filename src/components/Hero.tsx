import { ArrowDownRight } from '@phosphor-icons/react';
import { BRAND_LINKS } from '../content/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#06080d] pt-24 text-[#f3efe7]"
    >
      <video
        data-testid="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="./videos/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
      >
        <source src="./videos/hero-spotlight.mp4" type="video/mp4" />
      </video>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,10,15,0.42) 0%, rgba(8,10,15,0.28) 30%, rgba(8,10,15,0.82) 66%, rgba(8,10,15,0.97) 100%)',
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,10,15,0.84) 0%, rgba(8,10,15,0.46) 48%, rgba(8,10,15,0.06) 82%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="max-w-3xl">
          <p
            data-hero-stagger
            className="font-mono-spec mb-4 text-[11px] uppercase tracking-[0.28em] text-[#c8a86b]"
          >
            Белое и жёлтое золото 585 и 750 · Природные GIA · Лабораторные IGI
          </p>

          <h1
            data-hero-stagger
            className="font-display text-4xl font-normal leading-[1.04] tracking-[0.01em] text-[#f3efe7] sm:text-6xl lg:text-7xl"
          >
            Архитектура света в благородном золоте и живых бриллиантах
          </h1>

          <p
            data-hero-stagger
            className="mt-6 max-w-xl text-base leading-relaxed text-[#cfd5e2] sm:text-lg"
          >
            Культовые ювелирные силуэты без переплаты за бутиковую витрину. Подбираем природные и лабораторные камни с подтверждёнными сертификатами и изготавливаем украшения по вашему запросу.
          </p>

          <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full bg-[#c8a86b] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#080a0f] transition-opacity hover:opacity-90"
            >
              Смотреть коллекцию
            </a>

            <a
              href={BRAND_LINKS.telegramBot}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#f3efe7] underline decoration-[#c8a86b]/60 underline-offset-8 transition-colors hover:text-[#c8a86b]"
            >
              Индивидуальный расчёт в Telegram
              <ArrowDownRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
