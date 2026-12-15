import { ArrowDownRight } from '@phosphor-icons/react';
import { BRAND_LINKS } from '../content/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative grid min-h-screen grid-cols-1 bg-[#07090d] pt-18 text-[#f4f0e8] lg:grid-cols-12"
    >
      <div className="relative z-10 flex flex-col justify-between px-6 py-10 sm:px-12 lg:col-span-6 lg:h-[calc(100vh-4.5rem)] lg:px-14 lg:py-10 xl:px-20">
        <div className="my-auto max-w-xl">
          <p
            data-hero-stagger
            className="font-editorial mb-4 text-[11px] uppercase tracking-[0.28em] text-[#c8a86b]"
          >
            Золото 585 и 750 · Бриллианты GIA и IGI
          </p>

          <h1
            data-hero-stagger
            className="font-display text-4xl font-normal leading-[1.08] tracking-[0.01em] text-[#f4f0e8] sm:text-5xl xl:text-[54px]"
          >
            Культовые украшения высокого ювелирного искусства
          </h1>

          <p
            data-hero-stagger
            className="mt-5 max-w-lg text-base leading-relaxed text-[#cfd5e2] sm:text-[17px]"
          >
            Исполняем знаковые ювелирные украшения в золоте 750 и сертифицированных бриллиантах в 3-5 раз выгоднее бутиковой цены. Прозрачность чистой воды и ювелирный свет без компромиссов.
          </p>

          <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#collection"
              className="font-editorial inline-flex items-center justify-center border border-[#c8a86b] bg-[#c8a86b] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#07090d] transition-opacity hover:opacity-90"
            >
              Открыть коллекцию
            </a>

            <a
              href={BRAND_LINKS.telegramBot}
              target="_blank"
              rel="noreferrer"
              className="font-editorial inline-flex items-center gap-2 border-b border-[#c8a86b]/55 pb-1.5 text-[11px] uppercase tracking-[0.2em] text-[#f4f0e8] transition-colors hover:border-[#c8a86b] hover:text-[#c8a86b]"
            >
              Запросить расчёт в Telegram
              <ArrowDownRight size={15} />
            </a>
          </div>
        </div>

        <div
          data-hero-stagger
          className="mt-8 grid grid-cols-3 gap-3 border-t pt-5 sm:gap-5"
          style={{ borderColor: 'rgba(200, 168, 107, 0.22)' }}
        >
          <div>
            <p className="font-editorial text-[9px] uppercase tracking-[0.14em] text-[#c8a86b] sm:text-[10px] sm:tracking-[0.2em]">
              Металл
            </p>
            <p className="mt-1 text-xs text-[#cfd5e2]">Золото 585 и 750</p>
          </div>
          <div>
            <p className="font-editorial text-[9px] uppercase tracking-[0.14em] text-[#c8a86b] sm:text-[10px] sm:tracking-[0.2em]">
              Экспертиза
            </p>
            <p className="mt-1 text-xs text-[#cfd5e2]">Сертификаты GIA и IGI</p>
          </div>
          <div>
            <p className="font-editorial text-[9px] uppercase tracking-[0.14em] text-[#c8a86b] sm:text-[10px] sm:tracking-[0.2em]">
              Преимущество
            </p>
            <p className="mt-1 text-xs text-[#cfd5e2]">Выгоднее бутика в 3-5 раз</p>
          </div>
        </div>
      </div>

      <div className="relative h-[420px] overflow-hidden bg-[#05070b] lg:col-span-6 lg:h-[calc(100vh-4.5rem)] lg:border-l lg:border-[#c8a86b]/25">
        <video
          data-testid="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="./videos/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="./videos/hero-spotlight.mp4" type="video/mp4" />
        </video>

        <div
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 lg:block"
          style={{
            background: 'linear-gradient(90deg, rgba(7,9,13,0.4) 0%, transparent 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-7 z-10 flex select-none flex-col items-start sm:bottom-8 sm:left-9"
        >
          <span
            className="font-display text-xs tracking-[0.42em] uppercase sm:text-sm"
            style={{
              color: 'rgba(244, 240, 232, 0.46)',
              textShadow: '0 1px 1px rgba(0, 0, 0, 0.9), 0 0 18px rgba(200, 168, 107, 0.2)',
            }}
          >
            DIAMOND PRIVÉ
          </span>
          <span
            className="font-display -mt-0.5 origin-top scale-y-[-0.7] text-xs tracking-[0.42em] uppercase sm:text-sm"
            style={{
              color: 'rgba(244, 240, 232, 0.16)',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 82%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 82%)',
            }}
          >
            DIAMOND PRIVÉ
          </span>
        </div>
      </div>
    </section>
  );
}
