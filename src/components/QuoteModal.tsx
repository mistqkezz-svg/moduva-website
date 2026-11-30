import { X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DELIVERY_COUNTRIES } from '../data/models';
import { TranslationDict } from '../i18n/translations';
import { CustomerType, DeliveryCountry, ModuvaModel, QuotePrefill } from '../types/moduva';

interface QuoteModalProps {
  isOpen: boolean;
  t: TranslationDict;
  models: ModuvaModel[];
  prefill: QuotePrefill;
  onClose: () => void;
}

export function QuoteModal({ isOpen, t, models, prefill, onClose }: QuoteModalProps) {
  const [modelName, setModelName] = useState(prefill.modelName);
  const [customerType, setCustomerType] = useState<CustomerType>(prefill.customerType);
  const [country, setCountry] = useState<DeliveryCountry>(prefill.country);
  const [notes, setNotes] = useState(prefill.notes);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  useEffect(() => {
    if (isOpen) {
      setModelName(prefill.modelName);
      setCustomerType(prefill.customerType);
      setCountry(prefill.country);
      setNotes(prefill.notes);
      setFeedback(null);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
    setNotes('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quoteModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#080F18]/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-[#121E2B] border border-[#DCE4EC] dark:border-[#233548] rounded-2xl max-w-lg w-full p-6 sm:p-7 max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between gap-4 mb-1.5">
          <h3 id="quoteModalTitle" className="font-display font-bold text-xl text-[#102030] dark:text-[#EEF3F8]">
            {t.modalTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg border border-[#DCE4EC] dark:border-[#233548] flex items-center justify-center text-[#516477] dark:text-[#A9BACB] hover:border-[#1B5F8A] hover:text-[#102030] dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#516477] dark:text-[#A9BACB] mb-5">{t.modalDesc}</p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label htmlFor="mModel" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
              {t.formModel}
            </label>
            <select
              id="mModel"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A]"
            >
              {models.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name} ({m.area}) — €{m.price.toLocaleString('en-US')}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mName" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
              {t.formName}
            </label>
            <input
              id="mName"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.formNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mEmail" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
              {t.formEmail}
            </label>
            <input
              id="mEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.formEmailPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mType" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
              {t.cfgClientType}
            </label>
            <select
              id="mType"
              value={customerType}
              onChange={(e) => setCustomerType(e.target.value as CustomerType)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A]"
            >
              <option value="b2c">{t.cfgB2C}</option>
              <option value="b2b">{t.cfgB2B}</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mCountry" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
              {t.formCountry}
            </label>
            <select
              id="mCountry"
              value={country}
              onChange={(e) => setCountry(e.target.value as DeliveryCountry)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A]"
            >
              {DELIVERY_COUNTRIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {t[c.labelKey]}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label htmlFor="mNotes" className="text-xs font-semibold text-[#102030] dark:text-[#EEF3F8]">
              {t.formNotes}
            </label>
            <textarea
              id="mNotes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE4EC] dark:border-[#233548] bg-[#F6F8FA] dark:bg-[#0B131C] text-sm text-[#102030] dark:text-[#EEF3F8] focus:outline-none focus:border-[#1B5F8A]"
            />
          </div>

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              className="w-full py-3 px-5 rounded-lg bg-[#1B5F8A] hover:bg-[#144A6D] dark:bg-[#2B84BC] dark:hover:bg-[#3B98D4] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.modalSubmit}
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
  );
}
