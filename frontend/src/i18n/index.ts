import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { de } from "./de";

export const defaultNS = "common";

export const resources = {
  de,
} as const;

void i18n.use(initReactI18next).init({
  resources,
  lng: "de",
  fallbackLng: "de",
  supportedLngs: ["de"],
  ns: Object.keys(resources.de),
  defaultNS,
  interpolation: { escapeValue: false },
});

export default i18n;
