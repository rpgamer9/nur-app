import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChatBubbleLeftIcon,
  XMarkIcon,
  BookOpenIcon,
} from "@heroicons/react/24/outline";
import { useTranslation } from "../../hooks/useTranslation";
import { getAIInsight } from "../../utils/api";

// Fungsi untuk mendapatkan transliterasi latin
const getLatinTransliteration = (number) => {
  const transliterations = {};
  return transliterations[number] || "";
};

export default function AyahCard({
  number,
  text,
  translation,
  surahName,
  juz,
  page,
}) {
  const [showAI, setShowAI] = useState(false);
  const [aiInsight, setAiInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const { t, locale } = useTranslation();

  const handleAskAI = async () => {
    setLoading(true);
    const insight = await getAIInsight(
      text,
      `${surahName} - Ayat ${number}`,
      locale,
    );
    setAiInsight(insight.text);
    setLoading(false);
    setShowAI(true);
  };

  // Nomor ayat dalam lingkaran dengan angka Arab
  const AyatNumber = () => {
    // Konversi ke angka Arab
    const arabicNumber = number.toLocaleString("ar-SA");

    return (
      <span className="inline-flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium ml-2">
        {arabicNumber}
      </span>
    );
  };

  // Dapatkan latin transliteration
  const latinText = getLatinTransliteration(number);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
    >
      {/* Header: Info Ayat */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center">
              <BookOpenIcon className="w-3 h-3 mr-1" />
              {t("quran.juz")} {juz}
            </span>
            <span>•</span>
            <span>
              {t("quran.page")} {page}
            </span>
          </div>
        </div>
        <button
          onClick={handleAskAI}
          disabled={loading}
          className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors disabled:opacity-50 text-sm"
        >
          <ChatBubbleLeftIcon className="w-4 h-4" />
          <span className="hidden sm:inline">{t("quran.askAI")}</span>
        </button>
      </div>

      {/* Arabic Text dengan Nomor Ayat */}
      <div className="mb-3 flex items-start">
        <div className="text-right flex-1">
          <p className="text-3xl font-arabic leading-loose tracking-wide text-gray-900 dark:text-white">
            {text}
          </p>
        </div>
        <AyatNumber />
      </div>

      {/* Latin Transliteration */}
      {latinText && (
        <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-2 border-t border-gray-100 dark:border-gray-700 pt-3">
          {latinText}
        </p>
      )}

      {/* Translation */}
      <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
        {translation}
      </p>

      {/* AI Insight */}
      <AnimatePresence>
        {showAI && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <div className="p-4 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl relative">
              <button
                onClick={() => setShowAI(false)}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
              <h4 className="font-medium text-primary-700 dark:text-primary-300 mb-2 flex items-center text-sm">
                <ChatBubbleLeftIcon className="w-4 h-4 mr-1" />
                {t("quran.aiExplanation")}
              </h4>
              {loading ? (
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 text-sm">
                  <div className="loading-spinner w-3 h-3" />
                  <span>{t("common.loading")}</span>
                </div>
              ) : (
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {aiInsight}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
