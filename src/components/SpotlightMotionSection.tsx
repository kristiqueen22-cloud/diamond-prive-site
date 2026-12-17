import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import '@hyperframes/player';

export function SpotlightMotionSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="spotlight"
      className="border-y py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center">
        <div data-reveal className="lg:col-span-5">
          <div className="relative overflow-hidden border border-[var(--line)] bg-[#000000]">
            <video
              ref={videoRef}
              data-testid="showcase-video"
              autoPlay
              muted
              loop
              playsInline
              poster="./videos/showcase-poster.jpg"
              className="aspect-[4/5] w-full object-cover"
            >
              <source src="./videos/showcase-diamonds.mp4" type="video/mp4" />
            </video>
            <button
              type="button"
              onClick={toggleVideo}
              data-testid="showcase-video-toggle"
              aria-label={isPlaying ? 'Поставить видео на паузу' : 'Воспроизвести видео'}
              className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center border border-[#dfb7a6]/55 bg-black/80 text-[#f7f0ed] backdrop-blur-sm transition-colors hover:border-[#dfb7a6]"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>

        <div data-reveal className="lg:col-span-7">
          <p className="font-editorial mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
            Оптика камня и живой свет софитов
          </p>
          <h2 className="font-display text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
            Блеск, который не нуждается в фильтрах и придуманных эффектах
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
            Прямой студийный свет раскрывает подлинную геометрию огранки: прозрачность чистой воды, глубокий контраст граней и живую дисперсию света в каждом камне. Для клиентов перед отправкой заказа мы также снимаем реальные видео готового изделия при естественном освещении.
          </p>

          <div
            className="mt-10 overflow-hidden border"
            style={{
              borderColor: 'var(--line-strong)',
              backgroundColor: '#000000',
            }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-editorial text-[11px] uppercase tracking-[0.22em] text-[#dfb7a6]">
                Коллекция в движении
              </span>
              <span className="font-editorial text-[10px] uppercase tracking-[0.18em] text-[#baaca6]">
                {reducedMotion ? 'Статичный режим' : 'Обзор изделий'}
              </span>
            </div>

            {reducedMotion ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center p-8 text-center text-[#f7f0ed]">
                <img
                  src="./images/brand-logo.png"
                  alt="DIAMOND PRIVÉ"
                  className="h-28 w-28 rounded-full object-cover ring-1 ring-[#dfb7a6]/40"
                />
                <p className="font-display mt-4 text-3xl tracking-[0.14em]">DIAMOND PRIVÉ</p>
                <p className="font-editorial mt-2 text-xs uppercase tracking-[0.2em] text-[#baaca6]">
                  Золото 14K / 18K · Платина Pt950 · GIA и IGI
                </p>
              </div>
            ) : (
              <hyperframes-player
                data-testid="hyperframes-crest"
                src="./hyperframes/logo-motion/index.html"
                autoplay
                loop
                muted
                className="block aspect-video w-full"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
