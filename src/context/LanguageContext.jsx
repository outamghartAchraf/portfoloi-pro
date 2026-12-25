import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext(null);

const getInitialLanguage = () => {
  try {
    const stored = localStorage.getItem("language");
    return stored === "en" || stored === "fr" ? stored : "en";
  } catch {
    return "en";
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem("language", language);
    } catch {
      /* ignore */
    }
  }, [language]);

  const toggleLanguage = () => setLanguage((current) => (current === "fr" ? "en" : "fr"));
  const t = (path) =>
    path.split(".").reduce((value, key) => (value && value[key] !== undefined ? value[key] : path), translations[language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
