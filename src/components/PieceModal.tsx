import { useEffect, useState } from 'react';
import { CheckCircle, X } from '@phosphor-icons/react';
import { BRAND_LINKS, type JewelryPiece } from '../content/site';

interface PieceModalProps {
  piece: JewelryPiece | null;
  onClose: () => void;
}

export function PieceModal({ piece, onClose }: PieceModalProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  useEffect(() => {
    if (!piece) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [piece, onClose]);

  if (!piece) return null;

  return (
    <div
      data-testid="piece-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-piece-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border md:grid-cols-12"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--line-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          data-testid="piece-modal-close"
          onClick={onClose}
          aria-label="Закрыть карточку изделия"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          <X size={16} />
        </button>

        <div className="media-frame relative md:col-span-5">
          <img
            src={piece.image}
            alt={piece.title}
            className="h-full min-h-[260px] w-full object-cover"
          />
          {!reducedMotion && !piece.video && (
            <>
              <span
                aria-hidden="true"
                className="card-diamond-sheen"
                style={{ animationDelay: '0.3s' }}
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
                    width: `${Math.round(16 * (gp.scale ?? 1))}px`,
                    height: `${Math.round(16 * (gp.scale ?? 1))}px`,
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
            <video
              src={piece.video}
              poster={piece.image}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={piece.title}
              data-testid={`modal-video-${piece.id}`}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-7">
          <div>
            <span className="font-editorial block pr-12 text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
              {piece.categoryLabel} · {piece.metalLabel}
            </span>
            <h3
              id="modal-piece-title"
              className="font-display mt-2 text-2xl font-light text-[var(--ink)] sm:text-3xl"
            >
              {piece.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {piece.story}
            </p>

            <dl
              className="mt-4 grid grid-cols-1 gap-3 border-y py-3 text-xs sm:grid-cols-2"
              style={{ borderColor: 'var(--line)' }}
            >
              <div>
                <dt className="font-editorial uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Камень
                </dt>
                <dd className="mt-1 text-sm text-[var(--ink)]">{piece.stoneLabel}</dd>
              </div>
              <div>
                <dt className="font-editorial uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Огранка и объём
                </dt>
                <dd className="mt-1 text-sm text-[var(--ink)]">{piece.cutLabel}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-editorial uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Документы
                </dt>
                <dd className="mt-1 text-sm text-[var(--ink)]">{piece.certification}</dd>
              </div>
            </dl>

            <ul className="mt-4 space-y-2">
              {piece.craftNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                  <CheckCircle size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={`${BRAND_LINKS.telegramBot}?text=${encodeURIComponent(
                `Здравствуйте! Интересует расчёт изделия "${piece.title}" (${piece.metalLabel}).`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="font-editorial btn-shimmer inline-flex flex-1 items-center justify-center border px-6 py-3 text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-90"
            >
              Запросить индивидуальный расчёт
            </a>
            <a
              href={BRAND_LINKS.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="font-editorial border-b border-[var(--line-strong)] pb-1 text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              Каталог в Telegram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
