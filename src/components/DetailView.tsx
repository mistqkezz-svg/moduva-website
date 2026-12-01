import { ArrowLeft, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TranslationDict } from '../i18n/translations';
import { DetailViewMode, Language, ModelId, ModuvaModel, Theme } from '../types/moduva';
import { FloorPlanSvg } from './FloorPlanSvg';
import { ResilientImage } from './ResilientImage';
import { UtilityControls } from './UtilityControls';

interface DetailViewProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  models: ModuvaModel[];
  activeModelId: ModelId;
  onSelectModel: (id: ModelId) => void;
  onBackHome: () => void;
  onOpenQuote: (modelName: string) => void;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function DetailView({
  t,
  lang,
  theme,
  models,
  activeModelId,
  onSelectModel,
  onBackHome,
  onOpenQuote,
  onChangeLang,
  onToggleTheme,
}: DetailViewProps) {
  const [mode, setMode] = useState<DetailViewMode>('photos');
  const [slideIdx, setSlideIdx] = useState(0);

  const model = models.find((m) => m.id === activeModelId) ?? models[0];
  const totalSlides = model.gallery.length;

  useEffect(() => {
    setMode('photos');
    setSlideIdx(0);
  }, [activeModelId]);

  useEffect(() => {
    if (mode !== 'photos') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSlideIdx((prev) => (prev + 1) % totalSlides);
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, totalSlides]);

  const activePhoto = model.gallery[slideIdx];

  return (
    <section className="py-10 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#DCE4EC] dark:border-[#233548]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4] text-sm font-semibold whitespace-nowrap text-[#102030] dark:text-[#EEF3F8] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backHome}</span>
          </button>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {models.map((m) => {
                const isSelected = m.id === model.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectModel(m.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] border-[#1B5F8A] dark:border-[#2B84BC] text-white'
                        : 'bg-white dark:bg-[#121E2B] border-[#DCE4EC] dark:border-[#233548] text-[#516477] dark:text-[#A9BACB] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4]'
                    }`}
                  >
                    {m.shortName} ({m.area})
                  </button>
                );
              })}
            </div>

            <UtilityControls
              t={t}
              lang={lang}
              theme={theme}
              onChangeLang={onChangeLang}
              onToggleTheme={onToggleTheme}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 items-start">
          {/* Visual Gallery / Exterior / Floor Plan */}
          <div className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl overflow-hidden">
            <div className="relative aspect-[16/10] bg-[#EDF2F6] dark:bg-[#182738] overflow-hidden">
              {mode === 'photos' && (
                <>
                  <ResilientImage
                    src={activePhoto.src}
                    alt={`${model.name} - ${t[activePhoto.labelKey]}`}
                    className="w-full h-full object-cover"
                  />

                  <span className="absolute top-3.5 right-3.5 z-10 bg-[#102030]/85 text-white font-mono text-xs font-semibold px-2.5 py-1 rounded-md tabular-nums">
                    {slideIdx + 1} / {totalSlides}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides)}
                    aria-label={t.prevPhoto}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#102030]/75 hover:bg-[#1B5F8A] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % totalSlides)}
                    aria-label={t.nextPhoto}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#102030]/75 hover:bg-[#1B5F8A] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {mode === 'exterior' && (
                <ResilientImage
                  src={model.exteriorSrc}
                  alt={model.name}
                  className="w-full h-full object-cover"
                />
              )}

              {mode === 'plan' && (
                <div className="w-full h-full p-8 sm:p-10 flex items-center justify-center">
                  <FloorPlanSvg modelId={model.id} lang={lang} />
                </div>
              )}
            </div>

            {mode === 'photos' && (
              <div className="grid grid-cols-2 gap-3 p-4 bg-[#F6F8FA] dark:bg-[#0B131C] border-t border-[#DCE4EC] dark:border-[#233548]">
                {model.gallery.map((item, idx) => {
                  const isActive = idx === slideIdx;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`relative h-20 rounded-xl overflow-hidden border-2 transition-opacity cursor-pointer ${
                        isActive
                          ? 'border-[#1B5F8A] dark:border-[#3B98D4]'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={t[item.labelKey]}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent text-white text-xs font-medium py-1.5 px-2 truncate">
                        {t[item.labelKey]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-[#DCE4EC] dark:border-[#233548]">
              <span className="text-sm font-medium text-[#516477] dark:text-[#A9BACB]">
                {mode === 'photos'
                  ? t[activePhoto.labelKey]
                  : mode === 'exterior'
                    ? t.viewExterior
                    : t.viewPlan}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode('photos')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'photos'
                      ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] border-[#1B5F8A] dark:border-[#2B84BC] text-white'
                      : 'bg-transparent border-[#DCE4EC] dark:border-[#233548] text-[#516477] dark:text-[#A9BACB]'
                  }`}
                >
                  {t.viewPhotos}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('exterior')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'exterior'
                      ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] border-[#1B5F8A] dark:border-[#2B84BC] text-white'
                      : 'bg-transparent border-[#DCE4EC] dark:border-[#233548] text-[#516477] dark:text-[#A9BACB]'
                  }`}
                >
                  {t.viewExterior}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('plan')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'plan'
                      ? 'bg-[#1B5F8A] dark:bg-[#2B84BC] border-[#1B5F8A] dark:border-[#2B84BC] text-white'
                      : 'bg-transparent border-[#DCE4EC] dark:border-[#233548] text-[#516477] dark:text-[#A9BACB]'
                  }`}
                >
                  {t.viewPlan}
                </button>
              </div>
            </div>
          </div>

          {/* Model Specification Card */}
          <div className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-xs font-medium text-[#1B5F8A] dark:text-[#3B98D4] mb-2">
              {model.area} · {model.target[lang]}
            </p>
            <h1 className="font-display font-extrabold text-3xl text-balance text-[#102030] dark:text-[#EEF3F8] mb-2">
              {model.name}
            </h1>
            <div className="font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#1B5F8A] dark:text-[#3B98D4] mb-4">
              {model.priceLabel[lang]}
            </div>
            <p className="text-sm sm:text-base text-[#516477] dark:text-[#A9BACB] leading-relaxed mb-6">
              {model.fullDesc[lang]}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-5 mb-6 border-t border-b border-[#DCE4EC] dark:border-[#233548]">
              <div className="bg-[#EDF2F6] dark:bg-[#182738] rounded-xl p-3.5">
                <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-0.5">
                  {t.specArea}
                </span>
                <strong className="text-sm font-bold text-[#102030] dark:text-[#EEF3F8] tabular-nums">
                  {model.area}
                </strong>
              </div>
              <div className="bg-[#EDF2F6] dark:bg-[#182738] rounded-xl p-3.5">
                <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-0.5">
                  {t.specDimensions}
                </span>
                <strong className="text-sm font-bold text-[#102030] dark:text-[#EEF3F8] tabular-nums">
                  {model.dimensions}
                </strong>
              </div>
              <div className="bg-[#EDF2F6] dark:bg-[#182738] rounded-xl p-3.5">
                <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-0.5">
                  {t.specBeds}
                </span>
                <strong className="text-sm font-bold text-[#102030] dark:text-[#EEF3F8] tabular-nums">
                  {model.beds}
                </strong>
              </div>
              <div className="bg-[#EDF2F6] dark:bg-[#182738] rounded-xl p-3.5">
                <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-0.5">
                  {t.specEnergy}
                </span>
                <strong className="text-sm font-bold text-[#102030] dark:text-[#EEF3F8]">
                  {model.energyClass}
                </strong>
              </div>
              <div className="bg-[#EDF2F6] dark:bg-[#182738] rounded-xl p-3.5">
                <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-0.5">
                  {t.specInstall}
                </span>
                <strong className="text-sm font-bold text-[#102030] dark:text-[#EEF3F8]">
                  {t[model.timelineKey]}
                </strong>
              </div>
              <div className="bg-[#EDF2F6] dark:bg-[#182738] rounded-xl p-3.5">
                <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-0.5">
                  {t.specTarget}
                </span>
                <strong className="text-sm font-bold text-[#102030] dark:text-[#EEF3F8]">
                  {model.target[lang]}
                </strong>
              </div>
            </div>

            <div className="mb-7">
              <h2 className="text-xs font-medium tracking-wide text-[#516477] dark:text-[#A9BACB] mb-3">
                {t.keyFeatures}
              </h2>
              <ul className="space-y-2.5">
                {model.features[lang].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#516477] dark:text-[#A9BACB]"
                  >
                    <Check className="w-4 h-4 text-[#1B5F8A] dark:text-[#3B98D4] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote(model.name)}
              className="w-full py-3.5 px-5 rounded-lg bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
            >
              {t.detailQuoteBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
