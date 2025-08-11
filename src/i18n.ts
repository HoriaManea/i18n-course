import i18 from "i18next";
import { initReactI18next } from "react-i18next";

i18.use(initReactI18next).init({
  debug: true,
  fallbackLng: "en",

  resources: {
    en: {
      traslation: {
        title: "Click on the Vite and React logos to learn more",
      },
    },

    es: {
      traslation: {
        title: "Haz clic en los logotipos de Vite y React para aprender más",
      },
    },
  },
});

export default i18;
