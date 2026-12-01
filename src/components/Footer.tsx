import { TranslationDict } from '../i18n/translations';
import { Language, Theme } from '../types/moduva';
import { BrandMark } from './BrandMark';

interface FooterProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
}

export function Footer({
  t,
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onNavigateHome,
  onNavigateAbout,
}: FooterProps) {
  const navItems: Array<{ id: string; label: string; isAbout?: boolean }> = [
    { id: 'models', label: t.navModels },
    { id: 'configurator', label: t.navConfigurator },
    { id: 'about', label: t.navAbout, isAbout: true },
    { id: 'markets', label: t.navMarkets },
    { id: 'contact', label: t.navContact },
  ];

  return (
    <footer className="bg-white dark:bg-[#121E2B] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-[#DCE4EC] dark:border-[#233548]">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="cursor-pointer focus:outline-none text-left"
          >
            <BrandMark showSlogan slogan={t.slogan} />
          </button>

          <div className="flex flex-wrap items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => (item.isAbout ? onNavigateAbout() : onNavigateHome(item.id))}
                className="text-sm text-[#516477] dark:text-[#A9BACB] hover:text-[#1B5F8A] dark:hover:text-[#3B98D4] transition-colors whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'en' ? 'hu' : 'en')}
              className="px-2.5 py-1 text-xs font-mono font-semibold border border-[#DCE4EC] dark:border-[#233548] rounded-md text-[#516477] dark:text-[#A9BACB] hover:border-[#1B5F8A] cursor-pointer"
            >
              {lang === 'en' ? 'HU' : 'EN'}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-2.5 py-1 text-xs font-medium border border-[#DCE4EC] dark:border-[#233548] rounded-md text-[#516477] dark:text-[#A9BACB] hover:border-[#1B5F8A] cursor-pointer"
            >
              {theme === 'light' ? t.themeDark : t.themeLight}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 text-xs text-[#516477] dark:text-[#A9BACB]">
          <span>
            © 2022–2026 MODUVA Modular Homes Ltd. (Reg: MOD-2022-001). {t.footerNote}
          </span>
          <span>6720 Szeged, Innovation Street 12, Hungary</span>
        </div>
      </div>
    </footer>
  );
}
