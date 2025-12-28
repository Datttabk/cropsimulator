import React, { useState, useCallback, FC } from 'react';
import { FarmerInput, CropRecommendation, GroundingSource } from './types';
import Wizard from './components/Wizard';
import Results from './components/Results';
import Chatbot from './components/Chatbot';
import { useTranslations } from './hooks/useTranslations';

type Page = 'home' | 'wizard' | 'results';

const LanguageSelector: FC<{ language: string; setLanguage: (lang: 'en' | 'kn' | 'hi') => void; isHomePage: boolean }> = ({ language, setLanguage, isHomePage }) => {
    const languages = [
        { code: 'kn', name: 'ಕನ್ನಡ' },
        { code: 'hi', name: 'हिन्दी' },
        { code: 'en', name: 'English' },
    ];

    if (isHomePage) {
        return (
            <div className="absolute top-4 right-4 flex space-x-2">
                {languages.map(lang => (
                    <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code as 'en' | 'kn' | 'hi')}
                        className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${language === lang.code ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-100'}`}
                    >
                        {lang.name}
                    </button>
                ))}
            </div>
        );
    }
    
    return (
         <div className="fixed top-4 right-4 z-30">
            <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'kn' | 'hi')}
                className="bg-white border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
                {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
            </select>
        </div>
    )
};


const App: FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState<'en' | 'kn' | 'hi'>('kn');
  const [farmerInput, setFarmerInput] = useState<FarmerInput | null>(null);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [marketSources, setMarketSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations(language);

  const handleSimulationComplete = useCallback((input: FarmerInput, recs: CropRecommendation[], sources: GroundingSource[]) => {
    setFarmerInput(input);
    setRecommendations(recs);
    setMarketSources(sources);
    setIsLoading(false);
    setCurrentPage('results');
  }, []);

  const handleStartSimulation = () => {
    setError(null);
    setCurrentPage('wizard');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setFarmerInput(null);
    setRecommendations([]);
    setMarketSources([]);
    setError(null);
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'wizard':
        return (
          <Wizard
            onComplete={handleSimulationComplete}
            setIsLoading={setIsLoading}
            setError={setError}
            onBack={handleBackToHome}
            language={language}
          />
        );
      case 'results':
        return (
          <Results
            recommendations={recommendations}
            farmerInput={farmerInput}
            onBack={handleBackToHome}
            language={language}
            marketSources={marketSources}
          />
        );
      case 'home':
      default:
        return (
          <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-sky-100 to-green-100 p-4 text-center">
            <LanguageSelector language={language} setLanguage={setLanguage} isHomePage={true} />
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-2">
                🌾 {t('appTitle')}
              </h1>
              <p className="text-lg text-green-700">
                {t('appSubtitle')}
              </p>
            </header>
            <main className="space-y-4 w-full max-w-xs">
              <button
                onClick={handleStartSimulation}
                className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105"
              >
                {t('startSimulation')}
              </button>
              <button
                className="w-full bg-yellow-500 text-amber-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-yellow-600 transition-transform transform hover:scale-105"
              >
                {t('viewPastReports')}
              </button>
              <button
                className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105"
              >
                {t('contactExpert')}
              </button>
            </main>
             {error && <div className="mt-4 text-red-600 bg-red-100 p-3 rounded-md">{error}</div>}
            <footer className="absolute bottom-4 text-center text-gray-500 text-sm">
              <p>{t('supportedBy')}</p>
              <div className="flex justify-center items-center space-x-4 mt-2">
                <span className="font-semibold">AgriDept</span>
                <span className="font-semibold">GreenFuture NGO</span>
              </div>
            </footer>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-green-50/50 text-gray-800">
        {isLoading && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                    <p className="text-lg font-semibold text-green-700">{t('generatingPlan')}</p>
                    <p className="text-sm text-gray-600">{t('generatingPlanWait')}</p>
                </div>
            </div>
        )}
      {currentPage !== 'home' && <LanguageSelector language={language} setLanguage={setLanguage} isHomePage={false} />}
      {renderPage()}
      {currentPage !== 'home' && <Chatbot farmerInput={farmerInput} recommendations={recommendations} language={language} />}
    </div>
  );
};

export default App;