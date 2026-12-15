import { CaretDown } from '@phosphor-icons/react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../content/site';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="border-t py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-10 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <p className="font-editorial mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
            Детали заказа
          </p>
          <h2 className="font-display text-3xl font-light text-[var(--ink)] sm:text-4xl">
            Частые вопросы о камнях и расчёте
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
            Отвечаем открыто о происхождении бриллиантов, сертификации и индивидуальном изготовлении.
          </p>
        </div>

        <div data-reveal className="divide-y lg:col-span-8" style={{ borderColor: 'var(--line)' }}>
          {FAQ_ITEMS.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id} className="py-5" style={{ borderColor: 'var(--line)' }}>
                <button
                  type="button"
                  data-testid={`faq-trigger-${item.id}`}
                  aria-expanded={expanded}
                  onClick={() => setOpenId(expanded ? '' : item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <span className="font-display text-2xl font-light text-[var(--ink)] sm:text-[26px]">
                    {item.question}
                  </span>
                  <CaretDown
                    size={18}
                    className={`shrink-0 text-[var(--accent)] transition-transform duration-300 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p
                    data-testid={`faq-content-${item.id}`}
                    className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
