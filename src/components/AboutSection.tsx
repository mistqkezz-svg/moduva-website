import { TranslationDict } from '../i18n/translations';

interface AboutSectionProps {
  t: TranslationDict;
}

export function AboutSection({ t }: AboutSectionProps) {
  const values = [
    { title: t.val1Title, text: t.val1Text },
    { title: t.val2Title, text: t.val2Text },
    { title: t.val3Title, text: t.val3Text },
    { title: t.val4Title, text: t.val4Text },
  ];

  const team = [
    { initials: 'TB', name: 'Tamás Bánfi', role: t.roleCEO },
    { initials: 'RL', name: 'Roland Lakatos', role: t.roleArchitect },
    { initials: 'MT', name: 'Mark Tóth', role: t.roleEngineering },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-[#121E2B] border-b border-[#DCE4EC] dark:border-[#233548]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 mb-14 items-start">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1B5F8A] dark:text-[#3B98D4] font-semibold mb-2">
              {t.aboutEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102030] dark:text-[#EEF3F8] mb-4">
              {t.aboutTitle}
            </h2>
            <p className="text-base text-[#516477] dark:text-[#A9BACB] leading-relaxed mb-6">
              {t.aboutDesc}
            </p>

            <div className="bg-gradient-to-br from-[#1B5F8A] to-[#103A56] text-white rounded-2xl p-6">
              <h3 className="font-display font-bold text-lg mb-1.5">{t.uspTitle}</h3>
              <p className="text-sm text-white/90 leading-relaxed">{t.uspText}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-xl p-5"
              >
                <h3 className="font-display font-bold text-base text-[#1B5F8A] dark:text-[#3B98D4] mb-1.5">
                  {val.title}
                </h3>
                <p className="text-sm text-[#516477] dark:text-[#A9BACB] leading-relaxed">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-2xl text-[#102030] dark:text-[#EEF3F8] mb-6">
            {t.teamTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-xl p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1B5F8A]/12 dark:bg-[#2B84BC]/20 text-[#1B5F8A] dark:text-[#3B98D4] font-display font-extrabold text-base flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-[#102030] dark:text-[#EEF3F8]">
                    {member.name}
                  </h4>
                  <span className="text-sm text-[#516477] dark:text-[#A9BACB]">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
