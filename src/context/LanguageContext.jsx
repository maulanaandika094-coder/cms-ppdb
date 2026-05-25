import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Try to get saved language from localStorage, default to ID
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    return localStorage.getItem('appLanguage') || 'ID';
  });

  useEffect(() => {
    localStorage.setItem('appLanguage', currentLanguage);
  }, [currentLanguage]);

  const t = (key) => {
    if (!translations[currentLanguage]) return key;
    return translations[currentLanguage][key] || key;
  };

  const changeLanguage = (lang) => {
    // Standardize input from select values if needed
    if (lang.includes('English')) setCurrentLanguage('EN');
    else if (lang.includes('Indonesia')) setCurrentLanguage('ID');
    else setCurrentLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, t, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
