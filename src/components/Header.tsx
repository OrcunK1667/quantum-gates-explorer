import { Atom } from 'lucide-react';
import type { Language, Translations } from '../i18n/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
}

export function Header({ language, onLanguageChange, t }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-purple-500/20 bg-[#090612]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500 shadow-lg shadow-fuchsia-600/30 ring-1 ring-white/15">
            <Atom className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                {t.appTitle}
              </h1>
              <span className="hidden sm:inline-flex items-center rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-2.5 py-0.5 text-[11px] font-medium text-fuchsia-200">
                {t.badge}
              </span>
            </div>
            <p className="truncate text-xs text-slate-400 sm:text-sm">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* One-click TR | EN language toggle */}
        <div
          className="flex shrink-0 items-center rounded-full border border-purple-500/30 bg-[#140e24] p-1 shadow-inner"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('tr')}
            aria-pressed={language === 'tr'}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
              language === 'tr'
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/30'
                : 'text-slate-400 hover:text-purple-200'
            }`}
          >
            TR
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={language === 'en'}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
              language === 'en'
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/30'
                : 'text-slate-400 hover:text-purple-200'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
