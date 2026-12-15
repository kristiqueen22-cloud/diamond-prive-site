import { useEffect } from 'react';
import { CheckCircle, X } from '@phosphor-icons/react';
import { BRAND_LINKS, type JewelryPiece } from '../content/site';

interface PieceModalProps {
  piece: JewelryPiece | null;
  onClose: () => void;
}

export function PieceModal({ piece, onClose }: PieceModalProps) {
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
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border md:grid-cols-12"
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
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          <X size={16} />
        </button>

        <div className="media-frame md:col-span-5">
          <img
            src={piece.image}
            alt={piece.title}
            className="h-full min-h-[280px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              {piece.code} · {piece.metalLabel}
            </span>
            <h3
              id="modal-piece-title"
              className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-4xl"
            >
              {piece.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {piece.story}
            </p>

            <dl
              className="mt-6 grid grid-cols-1 gap-3 border-y py-4 text-xs sm:grid-cols-2"
              style={{ borderColor: 'var(--line)' }}
            >
              <div>
                <dt className="font-mono-spec uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Камень
                </dt>
                <dd className="mt-1 text-sm text-[var(--ink)]">{piece.stoneLabel}</dd>
              </div>
              <div>
                <dt className="font-mono-spec uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Огранка и объём
                </dt>
                <dd className="mt-1 text-sm text-[var(--ink)]">{piece.cutLabel}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono-spec uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Документы
                </dt>
                <dd className="mt-1 text-sm text-[var(--ink)]">{piece.certification}</dd>
              </div>
            </dl>

            <ul className="mt-5 space-y-2.5">
              {piece.craftNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-sm text-[var(--ink-muted)]">
                  <CheckCircle size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={BRAND_LINKS.telegramBot}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              Запросить индивидуальный расчёт
            </a>
            <a
              href={BRAND_LINKS.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              Каталог в Telegram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
