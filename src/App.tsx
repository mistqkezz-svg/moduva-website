import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { Configurator } from './components/Configurator';
import { ContactSection } from './components/ContactSection';
import { DetailView } from './components/DetailView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarketsSection } from './components/MarketsSection';
import { ModelsSection } from './components/ModelsSection';
import { QuoteModal } from './components/QuoteModal';
import { MODUVA_MODELS } from './data/models';
import { getTranslations } from './i18n/translations';
import {
  CardViewMode,
  ConfiguratorState,
  Language,
  ModelId,
  PageView,
  QuotePrefill,
  Theme,
} from './types/moduva';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('moduva_lang');
    return saved === 'hu' ? 'hu' : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('moduva_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [activeView, setActiveView] = useState<PageView>('home');
  const [heroPreviewId, setHeroPreviewId] = useState<ModelId>('compact');
  const [detailModelId, setDetailModelId] = useState<ModelId>('compact');

  const [cardViews, setCardViews] = useState<Record<ModelId, CardViewMode>>({
    compact: 'exterior',
    living: 'exterior',
    premium: 'exterior',
  });

  const [config, setConfig] = useState<ConfiguratorState>({
    model: 'compact',
    type: 'b2c',
    country: 'Hungary',
    selectedAddons: [],
  });

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill>({
    modelName: 'MODUVA Compact',
    customerType: 'b2c',
    country: 'Hungary',
    notes: '',
  });

  const t = getTranslations(lang);

  useEffect(() => {
    localStorage.setItem('moduva_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('moduva_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigateHome = (sectionId?: string) => {
    setActiveView('home');
    if (sectionId) {
      requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateAbout = () => {
    setActiveView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDetail = (id: ModelId) => {
    setDetailModelId(id);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (modelName?: string) => {
    setQuotePrefill({
      modelName: modelName ?? MODUVA_MODELS[0].name,
      customerType: 'b2c',
      country: 'Hungary',
      notes: '',
    });
    setQuoteModalOpen(true);
  };

  const handleApplyConfigToQuote = (total: number, addonLabels: string[]) => {
    const selectedModel = MODUVA_MODELS.find((m) => m.id === config.model) ?? MODUVA_MODELS[0];
    const addonsSummary = addonLabels.length > 0 ? addonLabels.join(', ') : t.noAddons;

    setQuotePrefill({
      modelName: selectedModel.name,
      customerType: config.type,
      country: config.country,
      notes: `${t.formModel}: ${selectedModel.name} (${selectedModel.area})\n${t.cfgRowAddons}: ${addonsSummary}\n${t.cfgEstTotal}: €${total.toLocaleString('en-US')}`,
    });
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] dark:bg-[#0B131C] text-[#102030] dark:text-[#EEF3F8] transition-colors">
      <Header
        t={t}
        lang={lang}
        theme={theme}
        activeView={activeView}
        onChangeLang={setLang}
        onToggleTheme={handleToggleTheme}
        onNavigateHome={handleNavigateHome}
        onNavigateAbout={handleNavigateAbout}
        onOpenQuote={() => handleOpenQuote()}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero
              t={t}
              lang={lang}
              theme={theme}
              models={MODUVA_MODELS}
              activeModelId={heroPreviewId}
              onSelectPreview={setHeroPreviewId}
              onOpenDetail={handleOpenDetail}
              onOpenQuote={() => handleOpenQuote()}
              onChangeLang={setLang}
              onToggleTheme={handleToggleTheme}
            />
            <ModelsSection
              t={t}
              lang={lang}
              models={MODUVA_MODELS}
              cardViews={cardViews}
              onChangeCardView={(id, view) =>
                setCardViews((prev) => ({ ...prev, [id]: view }))
              }
              onOpenDetail={handleOpenDetail}
              onOpenQuote={(modelName) => handleOpenQuote(modelName)}
            />
            <Configurator
              t={t}
              lang={lang}
              models={MODUVA_MODELS}
              config={config}
              onChangeConfig={setConfig}
              onApplyToQuote={handleApplyConfigToQuote}
            />
            <MarketsSection t={t} lang={lang} />
            <ContactSection t={t} models={MODUVA_MODELS} />
          </>
        )}

        {activeView === 'detail' && (
          <DetailView
            t={t}
            lang={lang}
            theme={theme}
            models={MODUVA_MODELS}
            activeModelId={detailModelId}
            onSelectModel={handleOpenDetail}
            onBackHome={() => handleNavigateHome('models')}
            onOpenQuote={(modelName) => handleOpenQuote(modelName)}
            onChangeLang={setLang}
            onToggleTheme={handleToggleTheme}
          />
        )}

        {activeView === 'about' && (
          <AboutPage
            t={t}
            lang={lang}
            theme={theme}
            onBackHome={() => handleNavigateHome()}
            onExploreModels={() => handleNavigateHome('models')}
            onOpenQuote={() => handleOpenQuote()}
            onChangeLang={setLang}
            onToggleTheme={handleToggleTheme}
          />
        )}
      </main>

      <Footer
        t={t}
        lang={lang}
        theme={theme}
        onChangeLang={setLang}
        onToggleTheme={handleToggleTheme}
        onNavigateHome={handleNavigateHome}
        onNavigateAbout={handleNavigateAbout}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        t={t}
        models={MODUVA_MODELS}
        prefill={quotePrefill}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
