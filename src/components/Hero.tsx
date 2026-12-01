import { ArrowRight } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { Language, ModelId, ModuvaModel, Theme } from '../types/moduva';
import { ResilientImage } from './ResilientImage';
import { UtilityControls } from './UtilityControls';

interface HeroProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  models: ModuvaModel[];
  activeModelId: ModelId;
  onSelectPreview: (id: ModelId) => void;
  onOpenDetail: (id: ModelId) => void;
  onOpenQuote: () => void;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function Hero({
  t,
  lang,
  theme,
  models,
  activeModelId,
  onSelectPreview,
  onOpenDetail,
  onOpenQuote,
  onChangeLang,
  onToggleTheme,
}: HeroProps) {
  const activeModel = models.find((m) => m.id === activeModelId) ?? models[0];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-20 border-b border-[#DCE4EC] dark:border-[#233548]">
      <div className="architectural-grid absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_70%_40%,black_15%,transparent_75%)]" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Clean utility strip above the fold */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#DCE4EC] dark:border-[#233548]">
          <p className="text-xs font-medium tracking-wide text-[#1B5F8A] dark:text-[#3B98D4]">
            {t.heroEyebrow}
          </p>

          <UtilityControls
            t={t}
            lang={lang}
            theme={theme}
            onChangeLang={onChangeLang}
            onToggleTheme={onToggleTheme}
          />
        </div>

        {/* Equal-height 2-Column Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-12 items-stretch">
          <div className="flex flex-col justify-center py-2">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] text-balance text-[#102030] dark:text-[#EEF3F8] mb-5">
              {t.heroTitlePrefix}{' '}
              <span className="text-[#1B5F8A] dark:text-[#3B98D4]">{t.heroTitleAccent}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#516477] dark:text-[#A9BACB] max-w-xl leading-relaxed mb-8">
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white font-semibold text-sm sm:text-base whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#models"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4] text-[#102030] dark:text-[#EEF3F8] font-semibold text-sm sm:text-base whitespace-nowrap transition-colors"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Interactive 3-Model Showcase */}
          <div className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-full">
            <div className="grid grid-cols-3 gap-2 mb-4" role="tablist" aria-label="Model Preview Switcher">
              {models.map((m) => {
                const isActive = m.id === activeModel.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectPreview(m.id)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors border whitespace-nowrap truncate cursor-pointer ${
                      isActive
                        ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] border-[#1B5F8A] dark:border-[#2B84BC] text-white'
                        : 'bg-[#EDF2F6] dark:bg-[#182738] border-[#DCE4EC] dark:border-[#233548] text-[#516477] dark:text-[#A9BACB] hover:text-[#102030] dark:hover:text-white'
                    }`}
                  >
                    {m.shortName} {m.area}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenDetail(activeModel.id)}
              className="group relative w-full aspect-[16/10] lg:flex-1 rounded-xl overflow-hidden border border-[#DCE4EC] dark:border-[#233548] bg-[#EDF2F6] dark:bg-[#182738] mb-4 cursor-pointer text-left"
            >
              <ResilientImage
                src={activeModel.exteriorSrc}
                alt={activeModel.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="min-w-0">
                <h2 className="font-display font-bold text-lg text-[#102030] dark:text-[#EEF3F8]">
                  {activeModel.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB] truncate">
                  {t[activeModel.heroSubKey]}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-display font-bold text-base sm:text-lg tabular-nums text-[#1B5F8A] dark:text-[#3B98D4] whitespace-nowrap">
                  {activeModel.priceLabel[lang]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural KPI Strip Below Hero Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 mt-12 border-t border-[#DCE4EC] dark:border-[#233548]">
          <div>
            <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
              €29,900
            </strong>
            <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
              {t.statStarting}
            </span>
          </div>
          <div>
            <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
              25–90 m²
            </strong>
            <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
              {t.statSizes}
            </span>
          </div>
          <div>
            <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
              4
            </strong>
            <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
              {t.statReach}
            </span>
          </div>
          <div>
            <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
              2022
            </strong>
            <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
              {t.statStaff}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
