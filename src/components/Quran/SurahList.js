import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";

export default function SurahList({ surahs, onSelectSurah }) {
  const { t, locale } = useTranslation();

  if (surahs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          {t("common.noResults")}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {surahs.map((surah, index) => (
        <motion.div
          key={surah.number}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => onSelectSurah(surah.number)}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {t("quran.surah")} {surah.number}
            </span>
            <span className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full">
              {surah.revelationType === "Mecca"
                ? "Makkah"
                : surah.revelationType === "Medina"
                  ? "Madinah"
                  : surah.revelationType}
            </span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
            {surah.englishName}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
            {surah.englishNameTranslation}
          </p>
          <div className="flex justify-between items-center">
            <p className="text-lg font-arabic text-gray-700 dark:text-gray-300">
              {surah.name}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {surah.numberOfAyahs} {t("quran.ayahs")}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
