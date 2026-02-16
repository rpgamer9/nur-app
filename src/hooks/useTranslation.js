import { useRouter } from "next/router";
import en from "../../public/locales/en/common.json";
import id from "../../public/locales/id/common.json";

const translations = { en, id };

export function useTranslation() {
  const router = useRouter();
  const { locale } = router;

  const t = (key) => {
    try {
      const keys = key.split(".");
      // Gunakan locale dari router, fallback ke 'en' jika tidak ada
      let value = translations[locale] || translations.en;

      for (const k of keys) {
        if (value && value[k] !== undefined) {
          value = value[k];
        } else {
          console.warn(
            `Translation key not found: ${key} for locale: ${locale}`,
          );
          return key;
        }
      }

      return value;
    } catch (error) {
      console.error("Translation error:", error);
      return key;
    }
  };

  return { t, locale };
}
