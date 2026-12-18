import { useEffect } from 'react';
import { X } from '@phosphor-icons/react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  doc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      data-testid="legal-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border p-6 sm:p-9"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--line-strong)',
          color: 'var(--ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          data-testid="legal-modal-close"
          onClick={onClose}
          aria-label="Закрыть документ"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          <X size={16} />
        </button>

        <p className="font-editorial text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
          Правовая информация · DIAMOND PRIVÉ
        </p>
        <h3 id="legal-modal-title" className="font-display mt-2 text-2xl sm:text-3xl">
          {isPrivacy ? 'Политика конфиденциальности' : 'Условия индивидуального заказа'}
        </h3>

        {isPrivacy ? (
          <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
            <p>
              Настоящий сайт DIAMOND PRIVÉ является информационной витриной высокого ювелирного искусства и не собирает персональные данные пользователей автоматически на сервере.
            </p>
            <p>
              В браузере локально сохраняется только технический параметр выбранной цветовой темы оформления (тёмная или светлая) без передачи третьим лицам.
            </p>
            <p>
              Параметры заявки в форме расчёта формируются исключительно на вашем устройстве. Переход и отправка запроса в Telegram-бот @diamondprive_ai осуществляются вами добровольно для персональной консультации и расчёта изделия.
            </p>
            <p>
              Обработка данных при оформлении индивидуального заказа и договора осуществляется в соответствии с законодательством Российской Федерации и закрепляется с клиентом индивидуально до старта производства.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
            <p>
              Все фотографии, 3D-визуализации и описания на сайте носят исключительно информационно-справочный характер, демонстрируют примеры исполнения и не являются публичной офертой (ст. 437 ГК РФ).
            </p>
            <p>
              Итоговая стоимость, точные сроки и характеристики изделия (сплав 14K / 18K или платина Pt950, природные GIA или лабораторные IGI бриллианты, индивидуальная гравировка) согласовываются персонально на этапе 3D-моделирования до запуска в производство.
            </p>
            <p>
              Производство каждого украшения начинается только после утверждения клиентом 3D-модели и сметы. Готовое изделие проходит фото- и видеоконтроль и доставляется застрахованным отправлением (Россия, СНГ, Европа в среднем 10-14 дней).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
