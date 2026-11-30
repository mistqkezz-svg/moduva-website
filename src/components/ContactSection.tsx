import { FormEvent, useState } from 'react';
import { DELIVERY_COUNTRIES } from '../data/models';
import { TranslationDict } from '../i18n/translations';
import { DeliveryCountry, ModuvaModel } from '../types/moduva';

interface ContactSectionProps {
  t: TranslationDict;
  models: ModuvaModel[];
}

export function ContactSection({ t, models }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState(models[0].name);
  const [country, setCountry] = useState<DeliveryCountry>('Hungary');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setFeedback({ type: 'error', text: t.feedbackErrorEmail });
      return;
    }

    setFeedback({ type: 'success', text: t.feedbackSuccess });
    setName('');
    setEmail('');
    setMessage('');
  };

  const socials = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'Pinterest'];

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-[#121E2B] border-b border-[#DCE4EC] dark:border-[#233548]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1B5F8A] dark:text-[#3B98D4] font-semibold mb-2">
            {t.contactEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102030] dark:text-[#EEF3F8]">
            {t.contactTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 items-start">
          {/* Corporate Details */}
          <div className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl p-6 sm:p-8">
            <h3 className="font-display font-bold text-xl text-[#102030] dark:text-[#EEF3F8] mb-5">
              {t.corpTitle}
            </h3>

            <ul className="divide-y divide-[#DCE4EC] dark:divide-[#233548] text-sm">
              <li className="py-3 first:pt-0">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#748BA9] dark:text-[#7F96AE] font-semibold mb-0.5">
                  {t.corpRegLabel}
                </span>
                <span className="text-[#102030] dark:text-[#EEF3F8]">
                  {t.corpStructure} · MOD-2022-001
                </span>
              </li>
              <li className="py-3">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#748BA9] dark:text-[#7F96AE] font-semibold mb-0.5">
                  {t.corpAddressLabel}
                </span>
                <span className="text-[#102030] dark:text-[#EEF3F8]">
                  6720 Szeged, Innovation Street 12, Hungary
                </span>
              </li>
              <li className="py-3">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#748BA9] dark:text-[#7F96AE] font-semibold mb-0.5">
                  {t.corpHoursLabel}
                </span>
                <span className="text-[#102030] dark:text-[#EEF3F8]">{t.corpHoursVal}</span>
              </li>
              <li className="py-3">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#748BA9] dark:text-[#7F96AE] font-semibold mb-0.5">
                  {t.corpPhoneLabel}
                </span>
                <a
                  href="tel:+36305550123"
                  className="text-[#1B5F8A] dark:text-[#3B98D4] font-medium hover:underline"
                >
                  +36 30 555 0123
                </a>
              </li>
              <li className="py-3 last:pb-0">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#748BA9] dark:text-[#7F96AE] font-semibold mb-0.5">
                  {t.corpEmailLabel}
                </span>
                <span className="text-[#102030] dark:text-[#EEF3F8] break-words">
                  moduva.example@gmail.com · info@moduva.example · support@moduva.example
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-4 pt-5 mt-5 border-t border-[#DCE4EC] dark:border-[#233548]">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#contact"
                  className="text-xs font-semibold text-[#516477] dark:text-[#A9BACB] hover:text-[#1B5F8A] dark:hover:text-[#3B98D4] underline underline-offset-4 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Quote Form */}
          <div className="bg-[#F6F8FA] dark:bg-[#0B131C] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl p-6 sm:p-8">
            <h3 className="font-display font-bold text-xl text-[#102030] dark:text-[#EEF3F8] mb-5">
              {t.formHeading}
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cName" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
                  {t.formName}
                </label>
                <input
                  id="cName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.formNamePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A] dark:focus:border-[#3B98D4]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cEmail" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
                  {t.formEmail}
                </label>
                <input
                  id="cEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.formEmailPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A] dark:focus:border-[#3B98D4]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cModel" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
                  {t.formModel}
                </label>
                <select
                  id="cModel"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A] dark:focus:border-[#3B98D4]"
                >
                  {models.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name} — €{m.price.toLocaleString('en-US')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cCountry" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
                  {t.formCountry}
                </label>
                <select
                  id="cCountry"
                  value={country}
                  onChange={(e) => setCountry(e.target.value as DeliveryCountry)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A] dark:focus:border-[#3B98D4]"
                >
                  {DELIVERY_COUNTRIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {t[c.labelKey]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="cMsg" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
                  {t.formMessage}
                </label>
                <textarea
                  id="cMsg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.formMessagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-white dark:bg-[#121E2B] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A] dark:focus:border-[#3B98D4]"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-lg bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  {t.formSubmit}
                </button>
              </div>

              {feedback && (
                <div
                  className={`sm:col-span-2 px-4 py-3 rounded-lg text-sm font-medium border ${
                    feedback.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-600/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/10 border-rose-600/40 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
