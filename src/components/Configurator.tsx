import { RotateCcw } from 'lucide-react';
import { CONFIGURATOR_ADDONS, DELIVERY_COUNTRIES } from '../data/models';
import { TranslationDict } from '../i18n/translations';
import { ConfiguratorState, Language, ModuvaModel } from '../types/moduva';

interface ConfiguratorProps {
  t: TranslationDict;
  lang: Language;
  models: ModuvaModel[];
  config: ConfiguratorState;
  onChangeConfig: (next: ConfiguratorState) => void;
  onApplyToQuote: (total: number, addonLabels: string[]) => void;
}

export function Configurator({
  t,
  lang,
  models,
  config,
  onChangeConfig,
  onApplyToQuote,
}: ConfiguratorProps) {
  const baseModel = models.find((m) => m.id === config.model) ?? models[0];
  const selectedAddonItems = CONFIGURATOR_ADDONS.filter((a) =>
    config.selectedAddons.includes(a.id),
  );
  const addonsTotal = selectedAddonItems.reduce((sum, item) => sum + item.price, 0);
  const total = baseModel.price + addonsTotal;

  const activeCountryMeta =
    DELIVERY_COUNTRIES.find((c) => c.value === config.country) ?? DELIVERY_COUNTRIES[0];

  const toggleAddon = (addonId: string) => {
    const exists = config.selectedAddons.includes(addonId);
    const nextAddons = exists
      ? config.selectedAddons.filter((id) => id !== addonId)
      : [...config.selectedAddons, addonId];
    onChangeConfig({ ...config, selectedAddons: nextAddons });
  };

  return (
    <section
      id="configurator"
      className="py-20 bg-[#F6F8FA] dark:bg-[#0B131C] border-b border-[#DCE4EC] dark:border-[#233548]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#1B5F8A] dark:text-[#3B98D4] mb-2">
            {t.configEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-balance text-[#102030] dark:text-[#EEF3F8] mb-3">
            {t.configTitle}
          </h2>
          <p className="text-base text-[#516477] dark:text-[#A9BACB] leading-relaxed">
            {t.configSubtitle}
          </p>
        </div>

        <div className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8">
          <div className="space-y-6">
            {/* 01. Base Model */}
            <div>
              <label className="block text-sm font-bold text-[#102030] dark:text-[#EEF3F8] mb-3">
                {t.cfgSelectModel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {models.map((m) => {
                  const isActive = m.id === config.model;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, model: m.id })}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#1B5F8A] dark:border-[#3B98D4] bg-[#1B5F8A]/10 dark:bg-[#2B84BC]/15 text-[#1B5F8A] dark:text-[#EEF3F8]'
                          : 'border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-[#102030] dark:text-[#EEF3F8] hover:border-[#1B5F8A]/50'
                      }`}
                    >
                      <span className="block text-sm font-bold">{m.name}</span>
                      <span className="block text-xs font-mono text-[#516477] dark:text-[#A9BACB] mt-0.5 tabular-nums">
                        {m.area} · €{m.price.toLocaleString('en-US')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02. Customer Type */}
            <div>
              <label className="block text-sm font-bold text-[#102030] dark:text-[#EEF3F8] mb-3">
                {t.cfgClientType}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onChangeConfig({ ...config, type: 'b2c' })}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    config.type === 'b2c'
                      ? 'border-[#1B5F8A] dark:border-[#3B98D4] bg-[#1B5F8A]/10 dark:bg-[#2B84BC]/15 text-[#1B5F8A] dark:text-[#EEF3F8]'
                      : 'border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-[#102030] dark:text-[#EEF3F8] hover:border-[#1B5F8A]/50'
                  }`}
                >
                  <span className="block text-sm font-bold">{t.cfgB2C}</span>
                  <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mt-0.5">
                    {t.cfgB2CSub}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeConfig({ ...config, type: 'b2b' })}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    config.type === 'b2b'
                      ? 'border-[#1B5F8A] dark:border-[#3B98D4] bg-[#1B5F8A]/10 dark:bg-[#2B84BC]/15 text-[#1B5F8A] dark:text-[#EEF3F8]'
                      : 'border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-[#102030] dark:text-[#EEF3F8] hover:border-[#1B5F8A]/50'
                  }`}
                >
                  <span className="block text-sm font-bold">{t.cfgB2B}</span>
                  <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mt-0.5">
                    {t.cfgB2BSub}
                  </span>
                </button>
              </div>
            </div>

            {/* 03. Delivery Country */}
            <div>
              <label className="block text-sm font-bold text-[#102030] dark:text-[#EEF3F8] mb-3">
                {t.cfgCountry}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {DELIVERY_COUNTRIES.map((country) => {
                  const isActive = country.value === config.country;
                  return (
                    <button
                      key={country.value}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, country: country.value })}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#1B5F8A] dark:border-[#3B98D4] bg-[#1B5F8A]/10 dark:bg-[#2B84BC]/15 text-[#1B5F8A] dark:text-[#EEF3F8]'
                          : 'border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-[#102030] dark:text-[#EEF3F8] hover:border-[#1B5F8A]/50'
                      }`}
                    >
                      <span className="block text-sm font-bold">{t[country.labelKey]}</span>
                      <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mt-0.5">
                        {country.leadTime[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04. Add-Ons */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <label className="block text-sm font-bold text-[#102030] dark:text-[#EEF3F8]">
                  {t.cfgAddons}
                </label>
                {config.selectedAddons.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChangeConfig({ ...config, selectedAddons: [] })}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#516477] dark:text-[#A9BACB] hover:text-[#1B5F8A] dark:hover:text-[#3B98D4] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{t.cfgResetBtn}</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONFIGURATOR_ADDONS.map((addon) => {
                  const checked = config.selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'border-[#1B5F8A] dark:border-[#3B98D4] bg-[#1B5F8A]/5 dark:bg-[#2B84BC]/10'
                          : 'border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium text-[#102030] dark:text-[#EEF3F8]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="w-4 h-4 accent-[#1B5F8A] dark:accent-[#3B98D4] rounded cursor-pointer"
                        />
                        <span>{t[addon.labelKey]}</span>
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#1B5F8A] dark:text-[#3B98D4] shrink-0">
                        +€{addon.price.toLocaleString('en-US')}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Specification Summary Panel */}
          <div className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#1B5F8A] dark:text-[#3B98D4] mb-1.5">
                {t.cfgSummaryTitle}
              </p>
              <h3 className="font-display font-bold text-xl text-[#102030] dark:text-[#EEF3F8]">
                {baseModel.name} · {baseModel.area}
              </h3>

              <div className="space-y-3 my-5 py-5 border-t border-b border-[#DCE4EC] dark:border-[#233548] text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#516477] dark:text-[#A9BACB]">{t.cfgBaseModelRow}</span>
                  <strong className="font-mono tabular-nums text-[#102030] dark:text-[#EEF3F8] font-semibold">
                    €{baseModel.price.toLocaleString('en-US')}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#516477] dark:text-[#A9BACB]">{t.cfgRowType}</span>
                  <strong className="text-[#102030] dark:text-[#EEF3F8] font-semibold">
                    {config.type === 'b2c' ? t.cfgB2C : t.cfgB2B}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#516477] dark:text-[#A9BACB]">{t.cfgRowCountry}</span>
                  <strong className="text-[#102030] dark:text-[#EEF3F8] font-semibold">
                    {t[activeCountryMeta.labelKey]}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#516477] dark:text-[#A9BACB]">{t.cfgRowInstall}</span>
                  <strong className="text-[#102030] dark:text-[#EEF3F8] font-semibold">
                    {t[baseModel.timelineKey]}
                  </strong>
                </div>

                {selectedAddonItems.length > 0 && (
                  <div className="pt-3 border-t border-[#DCE4EC] dark:border-[#233548] space-y-2">
                    <span className="block text-xs font-medium text-[#516477] dark:text-[#A9BACB]">
                      {t.cfgRowAddons}
                    </span>
                    {selectedAddonItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-[#102030] dark:text-[#EEF3F8]">{t[item.labelKey]}</span>
                        <span className="font-mono tabular-nums text-[#1B5F8A] dark:text-[#3B98D4] font-semibold">
                          +€{item.price.toLocaleString('en-US')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <span className="block text-xs text-[#516477] dark:text-[#A9BACB] mb-1">
                {t.cfgEstTotal}
              </span>
              <div className="font-display font-extrabold text-3xl sm:text-4xl tabular-nums text-[#1B5F8A] dark:text-[#3B98D4] mb-3">
                €{total.toLocaleString('en-US')}
              </div>

              {config.type === 'b2b' && (
                <p className="text-xs text-[#516477] dark:text-[#A9BACB] mb-4">
                  {t.cfgB2BNote}
                </p>
              )}

              <button
                type="button"
                onClick={() =>
                  onApplyToQuote(
                    total,
                    selectedAddonItems.map((a) => t[a.labelKey]),
                  )
                }
                className="w-full py-3.5 px-5 rounded-lg bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
              >
                {t.cfgRequestBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
