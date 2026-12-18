import { useEffect, useMemo, useState } from 'react';
import {
  COLLECTION_PIECES,
  FILTER_TABS,
  type JewelryPiece,
  type MetalFilter,
} from '../content/site';
import { PieceModal } from './PieceModal';

export function CollectionSection() {
  const [activeFilter, setActiveFilter] = useState<MetalFilter>('all');
  const [selectedPiece, setSelectedPiece] = useState<JewelryPiece | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const visiblePieces = useMemo(() => {
    if (activeFilter === 'all') return COLLECTION_PIECES;
    return COLLECTION_PIECES.filter((piece) => piece.filterTags.includes(activeFilter));
  }, [activeFilter]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  return (
    <section id="collection" className="mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32">
      <div
        data-reveal
        className="flex flex-col items-center gap-6 border-b pb-10 text-center"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="flex max-w-2xl flex-col items-center">
          <p className="font-editorial text-[10px] font-normal uppercase tracking-[0.34em] text-[var(--accent)]">
            Избранные силуэты высокой ювелирки
          </p>
          <div
            className="my-4 h-px w-10"
            style={{ backgroundColor: 'var(--line-strong)' }}
            aria-hidden="true"
          />
          <h2 className="font-display metal-rose-text text-4xl sm:text-5xl">
            Коллекция в золоте 14K / 18K и платине Pt950
          </h2>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">
            Примеры актуальных силуэтов, которые пользуются наибольшим спросом прямо сейчас. Под заказ доступен весь спектр трендовых премиальных украшений: белое, жёлтое и розовое золото, платина Pt950, природные GIA и лабораторные IGI бриллианты.
          </p>
        </div>

        <div
          className="mt-2 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Фильтр по металлу и камням"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`filter-${tab.id}`}
                onClick={() => setActiveFilter(tab.id)}
                className="font-editorial border px-5 py-2.5 text-[10px] font-normal uppercase tracking-[0.2em] transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--line)',
                  backgroundColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent-ink)' : 'var(--ink-muted)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePieces.map((piece) => (
          <article
            key={piece.id}
            data-testid={`piece-card-${piece.id}`}
            onPointerMove={handleCardPointerMove}
            className="gallery-card group flex flex-col"
          >
            <button
              type="button"
              onClick={() => setSelectedPiece(piece)}
              className="flex h-full w-full flex-col text-center focus:outline-none"
            >
              <div className="media-frame relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={piece.image}
                  alt={piece.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-[transform,filter] duration-700 group-hover:scale-[1.03] group-hover:brightness-[1.06] group-hover:contrast-[1.04]"
                />
                {!reducedMotion && !piece.video && (
                  <>
                    <span
                      aria-hidden="true"
                      className="card-diamond-sheen"
                      style={{ animationDelay: piece.glintPoints?.[0]?.delay ?? '0.5s' }}
                    />
                    {piece.glintPoints?.map((gp, gi) => (
                      <svg
                        key={gi}
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="card-facet-glint"
                        style={{
                          left: gp.x,
                          top: gp.y,
                          animationDelay: gp.delay,
                          width: `${Math.round(14 * (gp.scale ?? 1))}px`,
                          height: `${Math.round(14 * (gp.scale ?? 1))}px`,
                        }}
                      >
                        <path
                          d="M12 0L13.6 10.4L24 12L13.6 13.6L12 24L10.4 13.6L0 12L10.4 10.4L12 0Z"
                          fill="currentColor"
                        />
                      </svg>
                    ))}
                  </>
                )}
                {piece.video && !reducedMotion && (
                  <>
                    <video
                      src={piece.video}
                      poster={piece.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={piece.title}
                      data-testid={`collection-video-${piece.id}`}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute top-3 left-3 border border-[rgba(229,235,244,0.28)] bg-[rgba(0,0,0,0.68)] px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase text-[#e5ebf4] backdrop-blur-sm">
                      3D · Обзор
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-col items-center justify-between p-6 text-center">
                <div className="flex flex-col items-center">
                  <span className="font-editorial text-[10px] font-normal uppercase tracking-[0.24em] text-[var(--accent)]">
                    {piece.categoryLabel}
                  </span>

                  <h3 className="font-display mt-2.5 text-2xl leading-snug text-[var(--ink)] sm:text-[26px]">
                    {piece.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                    {piece.subtitle}
                  </p>
                </div>

                <div
                  className="font-editorial mt-6 w-full border-t pt-4 text-[10px] font-normal uppercase tracking-[0.2em] text-[var(--ink-muted)]"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {piece.metalLabel}
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      <PieceModal piece={selectedPiece} onClose={() => setSelectedPiece(null)} />
    </section>
  );
}
