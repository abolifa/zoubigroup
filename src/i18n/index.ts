import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ar from "./locales/ar.json";
import fr from "./locales/fr.json";
import tr from "./locales/tr.json";
import de from "./locales/gr.json";

export const languages = [
  { code: "en", label: "English", shortLabel: "EN", flag: "🇬🇧" },
  { code: "ar", label: "العربية", shortLabel: "ع", flag: "🇱🇾" },
  { code: "fr", label: "Français", shortLabel: "FR", flag: "🇫🇷" },
  { code: "tr", label: "Türkçe", shortLabel: "TR", flag: "🇹🇷" },
  { code: "de", label: "Deutsch", shortLabel: "DE", flag: "🇩🇪" },
] as const;

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
  document.documentElement.dir = i18n.dir(language);
});

void i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: ar },
    en: { translation: en },
    fr: { translation: fr },
    tr: { translation: tr },
    de: { translation: de },
  },
  supportedLngs: languages.map(({ code }) => code),
  lng: "en",
  fallbackLng: "en",
  initAsync: false,
  interpolation: { escapeValue: false },
});
