import { BESPOKE_STEPS } from '../content/site';

export function BespokeProcessSection() {
  return (
    <section
      id="process"
      className="border-t py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div data-reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="font-editorial text-[10px] font-normal uppercase tracking-[0.34em] text-[var(--accent)]">
            От эскиза до готового футляра
          </p>
          <div
            className="my-4 h-px w-10"
            style={{ backgroundColor: 'var(--line-strong)' }}
            aria-hidden="true"
          />
          <h2 className="font-display metal-rose-text text-4xl sm:text-5xl">
            Как проходит изготовление украшения на заказ
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            Прозрачный путь в девять этапов с личным контролем 3D-модели, живым видео камня и возможностью индивидуальной гравировки внутри изделия.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BESPOKE_STEPS.map((step) => (
            <div
              key={step.number}
              data-reveal
              className="flex flex-col border p-6 sm:p-7"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line)',
              }}
            >
              <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--line)' }}>
                <span className="font-display text-2xl text-[var(--accent)]">{step.number}</span>
                <span className="font-editorial text-[9px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                  Этап
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl leading-snug text-[var(--ink)] sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col items-center justify-between gap-4 border px-6 py-5 text-center sm:flex-row sm:text-left"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--line-strong)',
          }}
        >
          <div>
            <p className="font-editorial text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
              Доставка и персонализация
            </p>
            <p className="mt-1 text-sm text-[var(--ink)]">
              Доставка по Европе, СНГ и России в среднем 10-14 дней · Любая индивидуальная гравировка на внутренней стороне изделия по вашему запросу.
            </p>
          </div>
          <a
            href="#concierge"
            className="font-editorial btn-shimmer shrink-0 border px-6 py-3 text-[10px] uppercase tracking-[0.2em]"
          >
            Начать с этапа 01
          </a>
        </div>
      </div>
    </section>
  );
}
