import { createContext, useState } from "react";
import i18n from "../utils/i18n";

const LanguegeContext = createContext();

const LanguegeProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saveLang = localStorage.getItem("lang");
    if (saveLang === "en" || saveLang === "ru") {
      return saveLang;
    }
    return "en";
  });

  const toggleLang = (lang) => {
    setLang(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <LanguegeContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguegeContext.Provider>
  );
};

export { LanguegeContext, LanguegeProvider }