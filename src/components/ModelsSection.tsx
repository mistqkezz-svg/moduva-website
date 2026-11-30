import { ArrowUpRight } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { CardViewMode, Language, ModelId, ModuvaModel } from '../types/moduva';
import { FloorPlanSvg } from './FloorPlanSvg';

interface ModelsSectionProps {
  t: TranslationDict;
  lang: Language;
  models: ModuvaModel[];
  cardViews: Record<ModelId, CardViewMode>;
  onChangeCardView: (id: ModelId, view: CardViewMode) => void;
  onOpenDetail: (id: ModelId) => void;
  onOpenQuote: (modelName: string) => void;
}

export function ModelsSection({
  t,
  lang,
  models,
  cardViews,
  onChangeCardView,
  onOpenDetail,
  onOpenQuote,
}: ModelsSectionProps) {
  return (
    <section
      id="models"
      className="py-20 bg-white dark:bg-[#121E2B] border-b border-[#DCE4EC] dark:border-[#233548]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1B5F8A] dark:text-[#3B98D4] font-semibold mb-2">
            {t.modelsEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102030] dark:text-[#EEF3F8] mb-3">
            {t.modelsTitle}
          </h2>
          <p className="text-base text-[#516477] dark:text-[#A9BACB] leading-relaxed">
            {t.modelsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {models.map((m) => {
            const view = cardViews[m.id];

            return (
              <article
                key={m.id}
                className={`group flex flex-col rounded-2xl overflow-hidden bg-[#F6F8FA] dark:bg-[#0B131C] border transition-colors ${
                  m.featured
                    ? 'border-[#1B5F8A] dark:border-[#3B98D4]'
                    : 'border-[#DCE4EC] dark:border-[#233548] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4]'
                }`}
              >
                <div className="relative aspect-[16/10] bg-[#EDF2F6] dark:bg-[#182738] border-b border-[#DCE4EC] dark:border-[#233548] overflow-hidden">
                  <div className="absolute top-3 left-3 z-10 inline-flex rounded-lg bg-[#102030]/80 backdrop-blur-sm p-1 border border-white/15">
                    <button
                      type="button"
                      onClick={() => onChangeCardView(m.id, 'exterior')}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        view === 'exterior'
                          ? 'bg-[#1B5F8A] text-white'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      {t.viewExterior}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeCardView(m.id, 'plan')}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        view === 'plan'
                          ? 'bg-[#1B5F8A] text-white'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      {t.viewPlan}
                    </button>
                  </div>

                  {m.featured && (
                    <span className="absolute top-3 right-3 z-10 bg-[#1B5F8A] dark:bg-[#2B84BC] text-white text-[11px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md">
                      {t.popularBadge}
                    </span>
                  )}

                  {view === 'exterior' ? (
                    <button
                      type="button"
                      onClick={() => onOpenDetail(m.id)}
                      className="w-full h-full block cursor-pointer"
                    >
                      <img
                        src={m.exteriorSrc}
                        alt={m.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : (
                    <div className="w-full h-full pt-11 pb-4 px-5 flex items-center justify-center">
                      <FloorPlanSvg modelId={m.id} lang={lang} />
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-display font-bold text-xl text-[#102030] dark:text-[#EEF3F8]">
                      {m.name}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#1B5F8A] dark:text-[#3B98D4] tabular-nums">
                      {m.area}
                    </span>
                  </div>

                  <div className="font-display font-extrabold text-2xl tabular-nums text-[#102030] dark:text-[#EEF3F8] mb-3">
                    {m.priceLabel[lang]}
                  </div>

                  <p className="text-sm text-[#516477] dark:text-[#A9BACB] leading-relaxed mb-5 flex-1">
                    {m.short[lang]}
                  </p>

                  <ul className="grid grid-cols-2 gap-x-3 gap-y-2 py-4 mb-5 border-t border-b border-[#DCE4EC] dark:border-[#233548] text-xs text-[#516477] dark:text-[#A9BACB]">
                    {m.specs[lang].map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#1B5F8A] dark:bg-[#3B98D4] shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenDetail(m.id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4] text-xs sm:text-sm font-semibold text-[#102030] dark:text-[#EEF3F8] transition-colors cursor-pointer"
                    >
                      <span>{t.btnViewDetails}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(m.name)}
                      className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {t.btnQuoteShort}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
