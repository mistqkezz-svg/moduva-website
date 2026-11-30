import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { TranslationDict } from '../i18n/translations';
import { Language, Theme } from '../types/moduva';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onNavigate: (sectionId?: string) => void;
  onOpenQuote: () => void;
}

export function Header({
  t,
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onNavigate,
  onOpenQuote,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'models', label: t.navModels },
    { id: 'configurator', label: t.navConfigurator },
    { id: 'about', label: t.navAbout },
    { id: 'markets', label: t.navMarkets },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/90 dark:bg-[#0B131C]/90 backdrop-blur-md border-b border-[#DCE4EC] dark:border-[#233548] transition-colors">
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate();
          }}
          className="cursor-pointer focus:outline-none"
          aria-label="MODUVA Home"
        >
          <BrandMark />
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium whitespace-nowrap text-[#516477] dark:text-[#A9BACB] hover:text-[#1B5F8A] dark:hover:text-[#3B98D4] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white transition-colors cursor-pointer"
          >
            {t.navQuoteBtn}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-[#102030] dark:text-[#EEF3F8] cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] px-6 py-5 flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-left text-sm font-medium text-[#516477] dark:text-[#A9BACB] hover:text-[#1B5F8A] dark:hover:text-[#3B98D4] py-1 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#DCE4EC] dark:border-[#233548]">
            <div className="inline-flex border border-[#DCE4EC] dark:border-[#233548] rounded-md overflow-hidden">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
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
                className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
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
