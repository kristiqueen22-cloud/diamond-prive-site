import { Check, Copy, TelegramLogo } from '@phosphor-icons/react';
import { useState, type FormEvent } from 'react';
import { BRAND_LINKS } from '../content/site';

export function ConciergeSection() {
  const [category, setCategory] = useState('Кольцо / Солитер');
  const [metal, setMetal] = useState('Белое золото');
  const [stone, setStone] = useState('Природный GIA');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = notes.trim();
    if (cleaned.length < 3) {
      setError('Укажите размер, каратность или короткое пожелание для расчёта.');
      return;
    }
    setError('');
    const brief = `Запрос расчёта DIAMOND PRIVÉ: ${category}, металл: ${metal}, камень: ${stone}. Детали: ${cleaned}`;
    setSubmittedBrief(brief);
  };

  const handleCopy = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="concierge" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div
        data-reveal
        className="grid grid-cols-1 gap-10 rounded-3xl border p-7 sm:p-12 lg:grid-cols-12"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--line-strong)',
        }}
      >
        <div className="lg:col-span-5">
          <p className="font-mono-spec mb-3 text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
            Личный консьерж Дома
          </p>
          <h2 className="font-display text-3xl font-normal text-[var(--ink)] sm:text-5xl">
            Соберите параметры своего изделия
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Каждый расчёт готовится индивидуально по выбранному силуэту, пробе металла и сертификату камня. Сформируйте короткую заявку здесь и отправьте её в наш Telegram-бот.
          </p>

          <div
            className="mt-8 border-t pt-6"
            style={{ borderColor: 'var(--line)' }}
          >
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Или перейдите напрямую:
            </p>
            <div className="mt-3 flex flex-wrap gap-4">
              <a
                href={BRAND_LINKS.telegramBot}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[var(--accent)] underline underline-offset-4"
              >
                <TelegramLogo size={16} />
                Бот подбора @diamondprive_ai
              </a>
              <a
                href={BRAND_LINKS.telegramChannel}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[var(--ink)] underline underline-offset-4"
              >
                Закрытый канал @DIAMONDPRIVE2026
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Силуэт
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--line)',
                }}
              >
                <option>Кольцо / Солитер</option>
                <option>Цветные камни</option>
                <option>Браслет / Кафф</option>
                <option>Колье / Серьги</option>
                <option>По вашему фото</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Металл
              </span>
              <select
                value={metal}
                onChange={(e) => setMetal(e.target.value)}
                className="mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--line)',
                }}
              >
                <option>Белое золото</option>
                <option>Жёлтое золото</option>
                <option>Биколор (два золота)</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Камень
              </span>
              <select
                value={stone}
                onChange={(e) => setStone(e.target.value)}
                className="mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--line)',
                }}
              >
                <option>Природный GIA</option>
                <option>Лабораторный IGI</option>
                <option>Изумруд или сапфир</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Размер, желаемая каратность или комментарий
            </span>
            <textarea
              rows={3}
              data-testid="concierge-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Например: размер кольца 16.5, ориентир 2 ct, огранка овал или изумруд"
              className="mt-2 w-full rounded-xl border px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line)',
              }}
            />
          </label>

          {error && (
            <p data-testid="concierge-error" className="text-sm text-[#e37b7b]">
              {error}
            </p>
          )}

          <button
            type="submit"
            data-testid="concierge-submit"
            className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            Сформировать запрос для консьержа
          </button>

          {submittedBrief && (
            <div
              data-testid="concierge-result"
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line-strong)',
              }}
            >
              <p className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                Готовый текст заявки
              </p>
              <p className="mt-2 text-sm text-[var(--ink)]">{submittedBrief}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Скопировано' : 'Скопировать текст'}
                </button>
                <a
                  href={`${BRAND_LINKS.telegramBot}?text=${encodeURIComponent(submittedBrief)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.12em]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  Отправить в @diamondprive_ai
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
