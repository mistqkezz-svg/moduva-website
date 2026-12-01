import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { TranslationDict } from '../i18n/translations';
import { Language, PageView, Theme } from '../types/moduva';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  activeView: PageView;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onOpenQuote: () => void;
}

export function Header({
  t,
  lang,
  theme,
  activeView,
  onChangeLang,
  onToggleTheme,
  onNavigateHome,
  onNavigateAbout,
  onOpenQuote,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: string; label: string; isAbout?: boolean }> = [
    { id: 'models', label: t.navModels },
    { id: 'configurator', label: t.navConfigurator },
    { id: 'about', label: t.navAbout, isAbout: true },
    { id: 'markets', label: t.navMarkets },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavClick = (item: { id: string; isAbout?: boolean }) => {
    setMobileOpen(false);
    if (item.isAbout) {
      onNavigateAbout();
    } else {
      onNavigateHome(item.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#0B131C]/95 backdrop-blur-md border-b border-[#DCE4EC] dark:border-[#233548] transition-colors">
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5F8A]/40 rounded-md whitespace-nowrap shrink-0"
          aria-label="MODUVA Home"
        >
          <BrandMark />
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isCurrent =
              (item.isAbout && activeView === 'about') ||
              (item.id === 'models' && activeView === 'detail');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 underline-offset-8 decoration-2 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'text-[#1B5F8A] dark:text-[#3B98D4] underline decoration-[#1B5F8A] dark:decoration-[#3B98D4]'
                    : 'text-[#516477] dark:text-[#A9BACB] hover:text-[#102030] dark:hover:text-white hover:underline decoration-[#1B5F8A]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white transition-colors cursor-pointer"
          >
            {t.navQuoteBtn}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-[#102030] dark:text-[#EEF3F8] cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] px-6 py-5 flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            {navItems.map((item) => {
              const isCurrent =
                (item.isAbout && activeView === 'about') ||
                (item.id === 'models' && activeView === 'detail');

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`text-left text-sm font-medium py-1.5 cursor-pointer ${
                    isCurrent
                      ? 'text-[#1B5F8A] dark:text-[#3B98D4] font-semibold'
                      : 'text-[#516477] dark:text-[#A9BACB] hover:text-[#1B5F8A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#DCE4EC] dark:border-[#233548]">
            <div className="inline-flex border border-[#DCE4EC] dark:border-[#233548] rounded-md overflow-hidden">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1.5 text-xs font-mono font-bold cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#1B5F8A] text-white'
                    : 'bg-transparent text-[#516477] dark:text-[#A9BACB]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('hu')}
                className={`px-3 py-1.5 text-xs font-mono font-bold cursor-pointer ${
                  lang === 'hu'
                    ? 'bg-[#1B5F8A] text-white'
                    : 'bg-transparent text-[#516477] dark:text-[#A9BACB]'
                }`}
              >
                HU
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3 py-1.5 text-xs font-semibold border border-[#DCE4EC] dark:border-[#233548] rounded-md text-[#102030] dark:text-[#EEF3F8] cursor-pointer"
            >
              {theme === 'light' ? t.themeDark : t.themeLight}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[#1B5F8A] text-white cursor-pointer"
          >
            {t.ctaPrimary}
          </button>
        </div>
      )}
    </header>
  );
}
