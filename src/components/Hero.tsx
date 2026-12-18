import { ArrowDownRight, SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { useRef, useState } from 'react';
import { BRAND_LINKS } from '../content/site';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    if (!nextMuted && el.paused) {
      void el.play();
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="top"
      className="relative grid min-h-screen grid-cols-1 pt-18 lg:grid-cols-12"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
      }}
    >
      <div className="relative z-10 flex flex-col items-center justify-between px-6 py-10 text-center sm:px-12 lg:col-span-6 lg:min-h-[calc(100vh-4.5rem)] lg:px-14 lg:py-10 xl:px-20">
        <div className="my-auto flex max-w-xl flex-col items-center text-center">
          <p
            data-hero-stagger
            className="font-editorial text-[10px] font-normal uppercase tracking-[0.32em] text-[var(--accent)]"
          >
            Золото 14K / 18K · Платина Pt950 · GIA и IGI
          </p>

          <div
            data-hero-stagger
            className="mx-auto my-5 h-px w-12"
            style={{ backgroundColor: 'var(--line-strong)' }}
            aria-hidden="true"
          />

          <div data-hero-stagger className="relative inline-block">
            <svg
              aria-hidden="true"
              className="diamond-spark diamond-spark-1 absolute -top-3 left-[8%] h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
                fill="currentColor"
              />
            </svg>
            <svg
              aria-hidden="true"
              className="diamond-spark diamond-spark-2 absolute top-[32%] right-0 h-6 w-6 sm:-right-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
                fill="currentColor"
              />
            </svg>

            <h1 className="font-display text-4xl leading-[1.12] sm:text-5xl xl:text-[56px]">
              <span className="metal-rose-text block">
                Культовые украшения
                <br />
                высокого ювелирного
                <br />
                искусства
              </span>
              <span aria-hidden="true" className="hero-word-reflection">
                искусства
              </span>
            </h1>
          </div>

          <p
            data-hero-stagger
            className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]"
          >
            Создаём эксклюзивные украшения из золота 14K и 18K, а также платины Pt950 с природными и лабораторно выращенными бриллиантами.
          </p>

          <div
            data-hero-stagger
            className="mx-auto mt-5 max-w-md border px-5 py-3.5 text-center"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <p className="font-editorial text-[9px] font-normal uppercase tracking-[0.26em] text-[var(--accent)]">
              Витрина избранных силуэтов
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
              На сайте представлена камерная подборка самых востребованных силуэтов сезона. Это не полный каталог, а лишь небольшая витрина наших возможностей: у нас обширный выбор актуальных трендовых украшений высокого ювелирного класса, и мы изготовим любое изделие по вашему запросу или фото.
            </p>
          </div>

          <div data-hero-stagger className="mt-6 flex flex-wrap items-center justify-center gap-6">
            <a
              href="#collection"
              className="font-editorial btn-shimmer inline-flex items-center justify-center border px-8 py-3.5 text-[10px] font-normal uppercase tracking-[0.24em] transition-opacity hover:opacity-95"
            >
              Открыть коллекцию
            </a>

            <a
              href={BRAND_LINKS.telegramBot}
              target="_blank"
              rel="noreferrer"
              className="font-editorial inline-flex items-center gap-2 border-b pb-1.5 text-[10px] font-normal uppercase tracking-[0.22em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              style={{ borderColor: 'var(--line-strong)' }}
            >
              Запросить расчёт в Telegram
              <ArrowDownRight size={14} />
            </a>
          </div>
        </div>

        <div
          data-hero-stagger
          className="mt-8 grid w-full max-w-xl grid-cols-3 gap-3 border-t pt-5 text-center sm:gap-5"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <p className="font-editorial text-[9px] uppercase tracking-[0.18em] text-[var(--accent)] sm:text-[10px] sm:tracking-[0.22em]">
              Металл
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">Золото 14K / 18K и Pt950</p>
          </div>
          <div>
            <p className="font-editorial text-[9px] uppercase tracking-[0.18em] text-[var(--accent)] sm:text-[10px] sm:tracking-[0.22em]">
              Каратность
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">От 0,30 до 10+ ct</p>
          </div>
          <div>
            <p className="font-editorial text-[9px] uppercase tracking-[0.18em] text-[var(--accent)] sm:text-[10px] sm:tracking-[0.22em]">
              Доставка
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Европа, СНГ, РФ · <span className="whitespace-nowrap">10-14 дн.</span>
            </p>
          </div>
        </div>
      </div>

      <div
        className="relative h-[460px] overflow-hidden bg-[#000000] lg:col-span-6 lg:min-h-[calc(100vh-4.5rem)] lg:border-l"
        style={{ borderColor: 'var(--line)' }}
      >
        <video
          ref={videoRef}
          data-testid="hero-video"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          poster="./videos/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="./videos/hero-spotlight.mp4" type="video/mp4" />
        </video>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.84) 100%)',
          }}
        />

        <button
          type="button"
          onClick={toggleSound}
          data-testid="hero-sound-toggle"
          aria-label={isMuted ? 'Включить музыку видео' : 'Выключить музыку видео'}
          className="font-editorial absolute right-4 bottom-4 z-20 inline-flex items-center gap-2 border border-[#dfb7a6]/45 bg-black/75 px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] text-[#f7f0ed] backdrop-blur-sm transition-colors hover:border-[#dfb7a6]"
        >
          {isMuted ? <SpeakerSlash size={15} /> : <SpeakerHigh size={15} />}
          <span>{isMuted ? 'Включить звук' : 'Звук включён'}</span>
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex select-none flex-col items-center text-center sm:bottom-5"
        >
          <span
            className="font-display text-xs tracking-[0.46em] uppercase sm:text-sm"
            style={{
              color: 'rgba(247, 240, 237, 0.54)',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.92), 0 0 18px rgba(223, 183, 166, 0.24)',
            }}
          >
            DIAMOND PRIVÉ
          </span>
        </div>
      </div>
    </section>
  );
}
