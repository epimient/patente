import React, { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import RiskIndicator from './components/RiskIndicator';
import PatentList from './components/PatentList';
import { Moon, Sun } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Check system preference for dark mode
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      setDarkMode(prefersDark);
    }
  }, []);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleAnalysisComplete = (result) => {
    setAnalysisResult(result);
    setError(null);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setAnalysisResult(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-pastel-dark-background text-pastel-dark-text' : 'bg-pastel-light-background text-pastel-light-text'}`}>
      {/* Header */}
      <header className={`py-6 px-4 sm:px-6 lg:px-8 border-b ${darkMode ? 'border-pastel-dark-border' : 'border-pastel-light-border'}`}>
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pastel-light-primary to-pastel-light-secondary dark:from-pastel-dark-primary dark:to-pastel-dark-secondary bg-clip-text text-transparent">
              Patent Risk Analyzer
            </h1>
            <p className={`mt-1 text-sm ${darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'}`}>
              Discover potential patent conflicts with AI-powered analysis
            </p>
          </div>
          
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-all duration-300 ${
              darkMode 
                ? 'bg-pastel-dark-surface text-pastel-dark-text hover:bg-pastel-dark-primary' 
                : 'bg-pastel-light-surface text-pastel-light-text hover:bg-pastel-light-primary'
            }`}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SearchForm 
            onAnalysisComplete={handleAnalysisComplete} 
            onError={handleError}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            darkMode={darkMode}
          />
          
          {error && (
            <div className={`mt-6 p-4 rounded-lg border ${
              darkMode 
                ? 'bg-pastel-dark-surface border-pastel-dark-border text-pastel-dark-text' 
                : 'bg-pastel-light-surface border-pastel-light-border text-pastel-light-text'
            }`}>
              <p className="font-medium">Error:</p>
              <p>{error}</p>
            </div>
          )}
          
          {analysisResult && !isLoading && (
            <div className="mt-8 space-y-8">
              <RiskIndicator 
                riskAnalysis={analysisResult.risk_analysis} 
                darkMode={darkMode}
              />
              
              <PatentList 
                patents={analysisResult.similar_patents} 
                totalFound={analysisResult.total_patents_found}
                darkMode={darkMode}
              />
            </div>
          )}
          
          {isLoading && (
            <div className="mt-12 flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pastel-light-primary dark:border-pastel-dark-primary mb-4"></div>
              <p className={`${darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'}`}>Analyzing your invention...</p>
              <p className={`text-sm mt-2 ${darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'}`}>Searching through millions of patents with AI</p>
            </div>
          )}
        </div>
      </main>

      <footer className={`py-6 px-4 sm:px-6 lg:px-8 border-t ${darkMode ? 'border-pastel-dark-border text-pastel-dark-text' : 'border-pastel-light-border text-pastel-light-text'}`}>
        <div className="container mx-auto text-center">
          <p className="text-sm">Patent Risk Analyzer © {new Date().getFullYear()} - Protect your innovations</p>
        </div>
      </footer>
    </div>
  );
}

export default App;