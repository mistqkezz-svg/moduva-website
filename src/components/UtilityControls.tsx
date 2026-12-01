import { Moon, Sun } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { Language, Theme } from '../types/moduva';

interface UtilityControlsProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function UtilityControls({
  t,
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
}: UtilityControlsProps) {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className="inline-flex border border-[#DCE4EC] dark:border-[#233548] rounded-md bg-white dark:bg-[#121E2B] overflow-hidden"
        role="group"
        aria-label="Language switcher"
      >
        <button
          type="button"
          onClick={() => onChangeLang('en')}
          className={`px-2.5 py-1.5 text-xs font-mono font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            lang === 'en'
              ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] text-white'
              : 'text-[#516477] dark:text-[#A9BACB] hover:text-[#102030] dark:hover:text-white'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => onChangeLang('hu')}
          className={`px-2.5 py-1.5 text-xs font-mono font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            lang === 'hu'
              ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] text-white'
              : 'text-[#516477] dark:text-[#A9BACB] hover:text-[#102030] dark:hover:text-white'
          }`}
        >
          HU
        </button>
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Toggle Light/Dark Mode"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-xs font-medium text-[#516477] dark:text-[#A9BACB] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4] hover:text-[#102030] dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
      >
        {theme === 'light' ? (
          <>
            <Moon className="w-3.5 h-3.5" />
            <span>{t.themeDark}</span>
          </>
        ) : (
          <>
            <Sun className="w-3.5 h-3.5" />
            <span>{t.themeLight}</span>
          </>
        )}
      </button>
    </div>
  );
}
