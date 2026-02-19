import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MagnifyingGlassIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";
import { useTranslation } from "../hooks/useTranslation";
import { getSurahs, getSurahById } from "../utils/api";
import AyahCard from "../components/Quran/AyahCard";
import SurahList from "../components/Quran/SurahList";

export default function Quran() {
  const { t, locale } = useTranslation();
  const [surahs, setSurahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showTajweed, setShowTajweed] = useState(false);
  const [selectedTajweedRule, setSelectedTajweedRule] = useState(null);

  useEffect(() => {
    loadSurahs();
  }, []);

  const loadSurahs = async () => {
    setLoading(true);
    const data = await getSurahs();
    setSurahs(data);
    setLoading(false);
  };

  const selectSurah = async (id) => {
    setLoading(true);
    const surah = await getSurahById(id, locale);
    setSelectedSurah(surah);
    setLoading(false);
  };

  const filteredSurahs = surahs.filter(
    (surah) =>
      surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.name.includes(searchQuery) ||
      (locale === "id" &&
        surah.englishNameTranslation
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase())),
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t("quran.title")}
            </h1>
          </div>

          {!selectedSurah && (
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t("quran.search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
              />
            </div>
          )}
        </div>

        {selectedSurah ? (
          <div>
            <button
              onClick={() => setSelectedSurah(null)}
              className="mb-6 text-primary-600 dark:text-primary-400 hover:underline flex items-center group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">
                ←
              </span>
              <span className="ml-1">
                {t("common.back")} {t("quran.surah")}
              </span>
            </button>

            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {selectedSurah.englishName}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedSurah.englishNameTranslation} •{" "}
                {selectedSurah.numberOfAyahs} {t("quran.ayahs")}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                {t("quran.juz")} {selectedSurah.ayahs[0]?.juz} •{" "}
                {t("quran.revelationType")}: {selectedSurah.revelationType}
              </p>
            </div>

            <div className="space-y-4">
              {selectedSurah.ayahs.map((ayah) => (
                <AyahCard
                  key={ayah.number}
                  number={ayah.numberInSurah}
                  text={ayah.text}
                  translation={ayah.translation}
                  surahName={selectedSurah.englishName}
                  juz={ayah.juz}
                  page={ayah.page}
                  tajweedRule={selectedTajweedRule}
                />
              ))}
            </div>
          </div>
        ) : (
          <SurahList surahs={filteredSurahs} onSelectSurah={selectSurah} />
        )}
      </div>
    </div>
  );
}
