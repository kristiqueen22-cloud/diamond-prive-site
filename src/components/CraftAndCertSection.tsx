import { CRAFT_PILLARS } from '../content/site';

export function CraftAndCertSection() {
  return (
    <section id="craft" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div data-reveal className="max-w-2xl">
        <p className="font-mono-spec mb-3 text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
          Ювелирный стандарт Дома
        </p>
        <h2 className="font-display text-3xl font-normal text-[var(--ink)] sm:text-5xl">
          Честные материалы, проба металла и подтверждение каждого камня
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CRAFT_PILLARS.map((pillar) => (
          <div
            key={pillar.index}
            data-reveal
            className="flex flex-col justify-between rounded-2xl border p-7 sm:p-8"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line)',
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-spec text-xs tracking-[0.2em] text-[var(--accent)]">
                  {pillar.index}
                </span>
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {pillar.metric}
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl font-normal text-[var(--ink)]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
