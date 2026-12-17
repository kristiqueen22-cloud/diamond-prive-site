import { CRAFT_PILLARS } from '../content/site';

export function CraftAndCertSection() {
  return (
    <section id="craft" className="mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32">
      <div data-reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="font-editorial text-[10px] font-normal uppercase tracking-[0.34em] text-[var(--accent)]">
          Ювелирный стандарт Дома
        </p>
        <div
          className="my-4 h-px w-10"
          style={{ backgroundColor: 'var(--line-strong)' }}
          aria-hidden="true"
        />
        <h2 className="font-display metal-rose-text text-4xl sm:text-5xl">
          Честные материалы, проба металла и подтверждение каждого камня
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CRAFT_PILLARS.map((pillar) => (
          <div
            key={pillar.index}
            data-reveal
            className="flex flex-col items-center justify-between border p-8 text-center sm:p-10"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line)',
            }}
          >
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl tracking-[0.18em] text-[var(--accent)]">
                {pillar.index}
              </span>
              <span className="font-editorial mt-1.5 text-[10px] font-normal uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                {pillar.metric}
              </span>
              <div
                className="my-5 h-px w-10"
                style={{ backgroundColor: 'var(--line-strong)' }}
                aria-hidden="true"
              />

              <h3 className="font-display text-2xl text-[var(--ink)] sm:text-[26px]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
