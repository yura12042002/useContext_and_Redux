import { createContext, useState } from "react";
import './../utils/i18n'

const LanguegeContext = createContext();

const LanguegeProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saveLang = localStorage.getItem("lang");
    if (saveLang === "EN" || saveLang === "RU") {
      return saveLang;
    }
    return "EN";
  });

  const toggleLang = () => {
    setLang((prev) => (prev === "EN" ? "RU" : "EN"));
  };

  return (
    <LanguegeContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguegeContext.Provider>
  );
};



export {LanguegeContext, LanguegeProvider}