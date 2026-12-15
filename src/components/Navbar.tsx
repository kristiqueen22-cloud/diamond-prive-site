import { Moon, Sun, List, X } from '@phosphor-icons/react';
import { useState } from 'react';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#collection', label: 'Коллекция' },
  { href: '#spotlight', label: 'Живой блеск' },
  { href: '#craft', label: 'Стандарты' },
  { href: '#faq', label: 'Вопросы' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10">
        <a href="#top" className="flex items-center gap-3.5 focus:outline-none">
          <img
            src="./images/brand-logo.png"
            alt="DIAMOND PRIVÉ"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-[var(--line-strong)]"
          />
          <div className="flex flex-col">
            <span className="font-display text-xl font-light tracking-[0.22em] text-[var(--ink)]">
              DIAMOND PRIVÉ
            </span>
            <span className="font-editorial text-[9px] font-normal uppercase tracking-[0.34em] text-[var(--ink-muted)]">
              Haute Joaillerie
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-editorial text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle"
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            className="flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
          >
            {theme === 'dark' ? <Sun size={16} weight="light" /> : <Moon size={16} weight="light" />}
          </button>

          <a
            href="#concierge"
            className="font-editorial hidden border border-[var(--accent)] px-6 py-2.5 text-[10px] uppercase tracking-[0.22em] transition-colors hover:opacity-90 sm:inline-flex"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            Персональный расчёт
          </a>

          <button
            type="button"
            data-testid="mobile-menu-button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--ink)] md:hidden"
          >
            {menuOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          data-testid="mobile-menu"
          className="border-t px-5 py-6 md:hidden"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--line)',
          }}
        >
          <div className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-xs uppercase tracking-[0.2em] text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#concierge"
              onClick={() => setMenuOpen(false)}
              className="font-editorial mt-1 inline-flex w-full items-center justify-center border border-[var(--accent)] px-5 py-3 text-[11px] uppercase tracking-[0.2em]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              Персональный расчёт
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
