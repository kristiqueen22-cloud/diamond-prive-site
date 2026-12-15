import { useMemo, useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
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
        className="flex flex-col justify-between gap-8 border-b pb-10 lg:flex-row lg:items-end"
        style={{ borderColor: 'var(--line)' }}
      >
        <div>
          <p className="font-editorial mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
            Избранные силуэты 2026
          </p>
          <h2 className="font-display text-3xl font-normal tracking-tight text-[var(--ink)] sm:text-5xl">
            Коллекция в белом и жёлтом золоте
          </h2>
        </div>

        <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Фильтр по металлу и камням">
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
                className="font-editorial border px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] transition-colors"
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
              className="flex h-full w-full flex-col text-left focus:outline-none"
            >
              <div className="media-frame aspect-[3/4] w-full overflow-hidden">
                <img
                  src={piece.image}
                  alt={piece.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-editorial text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                      {piece.categoryLabel}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                    />
                  </div>

                  <h3 className="font-display mt-2.5 text-2xl font-normal leading-snug text-[var(--ink)]">
                    {piece.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {piece.subtitle}
                  </p>
                </div>

                <div
                  className="font-editorial mt-6 border-t pt-4 text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]"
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
