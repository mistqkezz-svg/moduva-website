import { DELIVERY_COUNTRIES } from '../data/models';
import { TranslationDict } from '../i18n/translations';

interface MarketsSectionProps {
  t: TranslationDict;
}

export function MarketsSection({ t }: MarketsSectionProps) {
  return (
    <section
      id="markets"
      className="py-20 bg-[#F6F8FA] dark:bg-[#0B131C] border-b border-[#DCE4EC] dark:border-[#233548]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1B5F8A] dark:text-[#3B98D4] font-semibold mb-2">
            {t.marketsEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102030] dark:text-[#EEF3F8] mb-3">
            {t.marketsTitle}
          </h2>
          <p className="text-base text-[#516477] dark:text-[#A9BACB] leading-relaxed">
            {t.marketsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DELIVERY_COUNTRIES.map((market, index) => (
            <div
              key={market.code}
              className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4] rounded-xl p-6 transition-colors"
            >
              <p className="font-mono text-xs font-semibold text-[#1B5F8A] dark:text-[#3B98D4] mb-3">
                0{index + 1} / {market.code}
              </p>
              <h3 className="font-display font-bold text-xl text-[#102030] dark:text-[#EEF3F8] mb-1.5">
                {t[market.labelKey]}
              </h3>
              <p className="text-sm text-[#516477] dark:text-[#A9BACB] leading-relaxed">
                {t[market.descKey]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
