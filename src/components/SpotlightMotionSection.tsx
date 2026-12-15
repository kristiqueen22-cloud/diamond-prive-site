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
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div data-reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[#080a0f]">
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
              className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#c8a86b]/50 bg-[#080a0f]/80 text-[#f3efe7] backdrop-blur-sm transition-colors hover:border-[#c8a86b]"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>

        <div data-reveal className="lg:col-span-7">
          <p className="font-mono-spec mb-3 text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
            Оптика камня и живой свет софитов
          </p>
          <h2 className="font-display text-3xl font-normal leading-tight text-[var(--ink)] sm:text-5xl">
            Блеск, который не нуждается в фильтрах и придуманных эффектах
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
            Под направленным ювелирным светом каждая грань показывает реальную геометрию огранки: чистоту возврата света, глубину сапфировых теней и живую дисперсию без искусственных бликов. Для клиентов перед заказом мы также показываем реальные видео камней при дневном освещении.
          </p>

          <div
            className="mt-10 overflow-hidden rounded-2xl border"
            style={{
              borderColor: 'var(--line-strong)',
              backgroundColor: '#080a0f',
            }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#c8a86b]">
                Сигнатура Дома · HyperFrames
              </span>
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#9fa8ba]">
                {reducedMotion ? 'Статичный режим' : '8s Spotlight Loop'}
              </span>
            </div>

            {reducedMotion ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center p-8 text-center text-[#f3efe7]">
                <img
                  src="./images/brand-logo.png"
                  alt="DIAMOND PRIVÉ"
                  className="h-28 w-28 rounded-full object-cover ring-1 ring-[#c8a86b]/40"
                />
                <p className="font-display mt-4 text-3xl tracking-[0.14em]">DIAMOND PRIVÉ</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#9fa8ba]">
                  Золото 585 и 750 · Природные GIA · Лабораторные IGI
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
