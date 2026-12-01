import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { Language, Theme } from '../types/moduva';
import { UtilityControls } from './UtilityControls';

interface AboutPageProps {
  t: TranslationDict;
  lang: Language;
  theme: Theme;
  onBackHome: () => void;
  onExploreModels: () => void;
  onOpenQuote: () => void;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

export function AboutPage({
  t,
  lang,
  theme,
  onBackHome,
  onExploreModels,
  onOpenQuote,
  onChangeLang,
  onToggleTheme,
}: AboutPageProps) {
  const values = [
    { title: t.val1Title, text: t.val1Text },
    { title: t.val2Title, text: t.val2Text },
    { title: t.val3Title, text: t.val3Text },
    { title: t.val4Title, text: t.val4Text },
  ];

  const workflow = [
    { title: t.aboutStep1Title, text: t.aboutStep1Text },
    { title: t.aboutStep2Title, text: t.aboutStep2Text },
    { title: t.aboutStep3Title, text: t.aboutStep3Text },
    { title: t.aboutStep4Title, text: t.aboutStep4Text },
  ];

  const team = [
    { initials: 'TB', name: 'Tamás Bánfi', role: t.roleCEO, bio: t.bioCEO },
    { initials: 'RL', name: 'Roland Lakatos', role: t.roleArchitect, bio: t.bioArchitect },
    { initials: 'MT', name: 'Mark Tóth', role: t.roleEngineering, bio: t.bioEngineering },
  ];

  return (
    <div className="bg-[#F6F8FA] dark:bg-[#0B131C]">
      {/* Page Hero */}
      <section className="relative overflow-hidden pt-8 pb-16 border-b border-[#DCE4EC] dark:border-[#233548]">
        <div className="architectural-grid absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_80%_30%,black_10%,transparent_75%)]" />

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#DCE4EC] dark:border-[#233548]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] hover:border-[#1B5F8A] dark:hover:border-[#3B98D4] text-sm font-semibold whitespace-nowrap text-[#102030] dark:text-[#EEF3F8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.aboutBackHome}</span>
            </button>

            <UtilityControls
              t={t}
              lang={lang}
              theme={theme}
              onChangeLang={onChangeLang}
              onToggleTheme={onToggleTheme}
            />
          </div>

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-[#1B5F8A] dark:text-[#3B98D4] mb-3">
              {t.aboutEyebrow}
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.1] text-balance text-[#102030] dark:text-[#EEF3F8] mb-5">
              {t.aboutTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#516477] dark:text-[#A9BACB] leading-relaxed">
              {t.aboutDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 mt-12 border-t border-[#DCE4EC] dark:border-[#233548]">
            <div>
              <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
                2022
              </strong>
              <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
                {t.aboutStatFounded}
              </span>
            </div>
            <div>
              <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
                24
              </strong>
              <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
                {t.aboutStatTeam}
              </span>
            </div>
            <div>
              <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
                4
              </strong>
              <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
                {t.aboutStatMarkets}
              </span>
            </div>
            <div>
              <strong className="block font-display font-extrabold text-2xl sm:text-3xl tabular-nums text-[#102030] dark:text-[#EEF3F8]">
                4–12 wks
              </strong>
              <span className="text-xs sm:text-sm text-[#516477] dark:text-[#A9BACB]">
                {t.aboutStatDelivery}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Principles + USP */}
      <section className="py-18 bg-white dark:bg-[#121E2B] border-b border-[#DCE4EC] dark:border-[#233548]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-stretch">
          <div className="bg-gradient-to-br from-[#1B5F8A] to-[#103A56] text-white rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-white/75 mb-2">MOD-2022-001 · Szeged</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-balance mb-4">
                {t.uspTitle}
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">{t.uspText}</p>
            </div>

            <div className="pt-8 mt-8 border-t border-white/15 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#102030] font-semibold text-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreModels}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors cursor-pointer"
              >
                {t.ctaSecondary}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-xl p-6"
              >
                <h3 className="font-display font-bold text-base text-[#1B5F8A] dark:text-[#3B98D4] mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-[#516477] dark:text-[#A9BACB] leading-relaxed">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Workflow */}
      <section className="py-18 bg-[#F6F8FA] dark:bg-[#0B131C] border-b border-[#DCE4EC] dark:border-[#233548]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-wide text-[#1B5F8A] dark:text-[#3B98D4] mb-2">
              {t.aboutProcessEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-balance text-[#102030] dark:text-[#EEF3F8]">
              {t.aboutProcessTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflow.map((step) => (
              <div
                key={step.title}
                className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] rounded-xl p-6"
              >
                <h3 className="font-display font-bold text-base text-[#102030] dark:text-[#EEF3F8] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#516477] dark:text-[#A9BACB] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive & Engineering Leadership */}
      <section className="py-18 bg-white dark:bg-[#121E2B] border-b border-[#DCE4EC] dark:border-[#233548]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102030] dark:text-[#EEF3F8] mb-8">
            {t.teamTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <article
                key={member.name}
                className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1B5F8A]/12 dark:bg-[#2B84BC]/20 text-[#1B5F8A] dark:text-[#3B98D4] font-display font-extrabold text-base flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#102030] dark:text-[#EEF3F8]">
                        {member.name}
                      </h3>
                      <span className="text-xs font-medium text-[#1B5F8A] dark:text-[#3B98D4]">
                        {member.role}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#516477] dark:text-[#A9BACB] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
