import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const LanguageContext = createContext({
  lang: "en",
  dir: "ltr",
  toggleLang: () => {},
  setLang: () => {},
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem("portfolio-lang") || "en";
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem("portfolio-lang", lang);
  }, [lang, dir]);

  const setLang = useCallback((l) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === "en" ? "ar" : "en")), []);

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export const pick = (obj, lang) => {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  if (typeof obj === "object" && (obj.en || obj.ar)) return obj[lang] ?? obj.en ?? "";
  return obj;
};

export const tr = (uiNode, lang) => {
  if (uiNode == null) return "";
  if (typeof uiNode === "string") return uiNode;
  if (typeof uiNode === "object" && (uiNode.en || uiNode.ar)) return uiNode[lang] ?? uiNode.en;
  return uiNode;
};
