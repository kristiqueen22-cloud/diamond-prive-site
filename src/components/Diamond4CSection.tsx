import { useState } from 'react';
import {
  DIAMOND_CLARITY_SCALE,
  DIAMOND_COLOR_SCALE,
  DIAMOND_CUT_SCALE,
} from '../content/site';
import { DiamondCrystal3D } from './DiamondCrystal3D';

type GuideTab = 'carat' | 'color' | 'clarity' | 'cut';

const TABS: { id: GuideTab; label: string; code: string }[] = [
  { id: 'carat', label: 'Каратность', code: 'Carat' },
  { id: 'color', label: 'Цвет (GIA)', code: 'Color' },
  { id: 'clarity', label: 'Чистота', code: 'Clarity' },
  { id: 'cut', label: 'Огранка', code: 'Cut' },
];

export function Diamond4CSection() {
  const [activeTab, setActiveTab] = useState<GuideTab>('color');

  return (
    <section
      id="guide-4c"
      className="border-t py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div data-reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="font-editorial text-[10px] font-normal uppercase tracking-[0.34em] text-[var(--accent)]">
            Геммологический отбор
          </p>
          <div
            className="my-4 h-px w-10"
            style={{ backgroundColor: 'var(--line-strong)' }}
            aria-hidden="true"
          />
          <h2 className="font-display metal-rose-text text-4xl sm:text-5xl">
            Подбор бриллиантов по системе 4C
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Работаем с камнями различной каратности: от 0,30 до 10 ct и выше. Подбираем бриллианты по системе 4C (Carat, Color, Clarity, Cut), учитывая форму огранки, оттенок и чистоту каждого камня. Полный цикл ювелирного производства: от индивидуального дизайна и 3D-моделирования до профессиональной закрепки бриллиантов и финишной обработки.
          </p>
          <p className="font-editorial mt-4 border px-5 py-2 text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]" style={{ borderColor: 'var(--line-strong)' }}>
            Natural Diamonds &amp; Lab-Grown Diamonds · Сертификация GIA и IGI · Золото 14K / 18K · Платина Pt950
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div data-reveal className="lg:col-span-4">
            <DiamondCrystal3D activeTab={activeTab} />
            <div
              className="border border-t-0 p-5 text-center"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
              }}
            >
              <p className="font-editorial text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                Живое преломление граней
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                Наведите курсор на кристалл, чтобы оценить игру света под разными углами, а справа переключите любой параметр шкалы 4C.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="border p-6 sm:p-8 lg:col-span-8"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line)',
            }}
          >
            <div
              className="flex flex-wrap gap-2 border-b pb-5"
              role="tablist"
              aria-label="Шкалы оценки бриллианта 4C"
              style={{ borderColor: 'var(--line)' }}
            >
              {TABS.map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`tab-4c-${t.id}`}
                    onClick={() => setActiveTab(t.id)}
                    className="font-editorial border px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] transition-colors"
                    style={{
                      borderColor: isActive ? 'var(--accent)' : 'var(--line)',
                      backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? 'var(--accent-ink)' : 'var(--ink-muted)',
                    }}
                  >
                    {t.code} · {t.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'carat' && (
              <div data-testid="panel-4c-carat" className="pt-6">
                <h3 className="font-display text-2xl text-[var(--ink)] sm:text-3xl">
                  Каратность: от 0,30 до 10 ct и выше
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  Карат измеряет массу камня (1 ct равен 0,2 г), а визуальный размер на руке зависит также от глубины павильона и формы огранки: овалы, груши и радианты выглядят крупнее классического круга при том же весе.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { weight: '0,30 - 0,90 ct', role: 'Деликатная ежедневная классика и паве' },
                    { weight: '1,00 - 2,50 ct', role: 'Универсальный центр помолвочных колец' },
                    { weight: '3,00 - 5,00 ct', role: 'Заметный коллекционный формат трилогий' },
                    { weight: '6,00 - 10+ ct', role: 'Уникальные солитеры высокой ювелирки' },
                  ].map((item, idx) => (
                    <div
                      key={item.weight}
                      className="flex flex-col items-center border p-4 text-center"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: 'var(--line)',
                      }}
                    >
                      <span
                        className="mb-3 inline-block rounded-full border border-[var(--accent)]/60 bg-[radial-gradient(circle_at_35%_35%,#ffffff,#dfb7a6_65%,#3b2d29)]"
                        style={{
                          width: `${20 + idx * 10}px`,
                          height: `${20 + idx * 10}px`,
                        }}
                        aria-hidden="true"
                      />
                      <p className="font-editorial text-xs uppercase tracking-[0.14em] text-[var(--ink)]">
                        {item.weight}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                        {item.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'color' && (
              <div data-testid="panel-4c-color" className="pt-6">
                <h3 className="font-display text-2xl text-[var(--ink)] sm:text-3xl">
                  Цвет бриллианта по международной шкале GIA (D - J)
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  Чем ближе группа к началу алфавита (D-F), тем выше ледяная бесцветность кристалла. Также работаем с редкими цветными бриллиантами Fancy Yellow, Fancy Pink и Fancy Blue.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {DIAMOND_COLOR_SCALE.map((c, idx) => {
                    const tint = [
                      '#ffffff',
                      '#fdfdfc',
                      '#fafaf6',
                      '#f5f2e6',
                      '#efe8d2',
                      '#eadfc0',
                      '#e2d2a6',
                    ][idx];
                    return (
                      <div
                        key={c.grade}
                        className="flex flex-col items-center border p-3 text-center"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: idx <= 2 ? 'var(--line-strong)' : 'var(--line)',
                        }}
                      >
                        <span
                          className="mb-2.5 h-8 w-8 rounded-full border border-white/25"
                          style={{
                            background: `radial-gradient(circle at 35% 30%, #ffffff, ${tint} 70%, #5a5244 100%)`,
                          }}
                          aria-hidden="true"
                        />
                        <span className="font-display text-xl text-[var(--ink)]">{c.grade}</span>
                        <span className="mt-1 text-[10px] leading-tight text-[var(--accent)]">
                          {c.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs text-[var(--ink-muted)]">
                  Наша базовая рекомендация для платины Pt950 и белого золота: категории D, E, F и G.
                </p>
              </div>
            )}

            {activeTab === 'clarity' && (
              <div data-testid="panel-4c-clarity" className="pt-6">
                <h3 className="font-display text-2xl text-[var(--ink)] sm:text-3xl">
                  Чистота бриллианта (Clarity)
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  Показывает отсутствие внутренних включений и внешних особенностей при 10x увеличении. Для безупречной игры света отбираем камни от FL до VS2.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {DIAMOND_CLARITY_SCALE.map((cl) => (
                    <div
                      key={cl.grade}
                      className="border p-4"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: cl.grade.startsWith('I1') ? 'var(--line)' : 'var(--line-strong)',
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-xl text-[var(--ink)]">{cl.grade}</span>
                        <span className="font-editorial text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                          {cl.title}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {cl.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'cut' && (
              <div data-testid="panel-4c-cut" className="pt-6">
                <h3 className="font-display text-2xl text-[var(--ink)] sm:text-3xl">
                  Огранка (Cut): пропорции, симметрия и полировка
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  Именно качество огранки определяет, вернёт ли бриллиант свет вверх ослепительной игрой или пропустит его вниз без блеска. Включает три критерия: Пропорции, Симметрию и Полировку.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {DIAMOND_CUT_SCALE.map((cut, idx) => (
                    <div
                      key={cut.grade}
                      className="flex flex-col justify-between border px-2.5 py-3.5 text-center"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: idx <= 1 ? 'var(--line-strong)' : 'var(--line)',
                      }}
                    >
                      <div>
                        <span className="font-editorial block text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                          {cut.grade}
                        </span>
                        <p className="mt-1.5 break-words text-[11px] leading-tight text-[var(--ink)]">
                          {cut.title}
                        </p>
                      </div>
                      <p className="mt-2 text-[11px] leading-snug text-[var(--ink-muted)]">
                        {cut.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
