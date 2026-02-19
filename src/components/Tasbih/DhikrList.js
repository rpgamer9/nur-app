import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// Database dzikir lengkap sesuai gambar
const ALL_DHIKR = [
  {
    id: 1,
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhanallah",
    translation: "Maha Suci Allah",
    count: 33,
    category: "tasbih",
  },
  {
    id: 2,
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    translation: "Segala Puji Bagi Allah",
    count: 33,
    category: "tahmid",
  },
  {
    id: 3,
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Allah Maha Besar",
    count: 33,
    category: "takbir",
  },
  {
    id: 4,
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
    latin: "La ilaha illallah",
    translation: "Tiada Tuhan Selain Allah",
    count: 100,
    category: "tahlil",
  },
  {
    id: 5,
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    latin: "Astaghfirullah",
    translation: "Aku Memohon Ampunan Allah",
    count: 100,
    category: "istighfar",
  },
  {
    id: 6,
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    latin: "Subhanallah wa bihamdihi",
    translation: "Maha Suci Allah dengan segala puji-Nya",
    count: 100,
    category: "tasbih",
  },
  {
    id: 7,
    arabic: "سُبْحَانَ اللَّهِ الْعَظِيمِ",
    latin: "Subhanallahil Adzim",
    translation: "Maha Suci Allah Yang Maha Agung",
    count: 100,
    category: "tasbih",
  },
  {
    id: 8,
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "La hawla wa la quwwata illa billah",
    translation: "Tiada daya dan kekuatan kecuali dengan Allah",
    count: 100,
    category: "tahlil",
  },
];

export default function DhikrList() {
  const { t, locale } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: locale === "id" ? "Semua" : "All" },
    { id: "tasbih", name: "Tasbih" },
    { id: "tahmid", name: "Tahmid" },
    { id: "takbir", name: "Takbir" },
    { id: "tahlil", name: "Tahlil" },
    { id: "istighfar", name: "Istighfar" },
  ];

  const filteredDhikr = ALL_DHIKR.filter((dhikr) => {
    const matchesCategory =
      selectedCategory === "all" || dhikr.category === selectedCategory;
    const matchesSearch =
      dhikr.latin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dhikr.arabic.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // Terjemahan dalam bahasa Inggris untuk mode EN
  const getTranslation = (dhikr) => {
    if (locale === "en") {
      const translations = {
        "Maha Suci Allah": "Glory be to Allah",
        "Segala Puji Bagi Allah": "Praise be to Allah",
        "Allah Maha Besar": "Allah is the Greatest",
        "Tiada Tuhan Selain Allah": "There is no god but Allah",
        "Aku Memohon Ampunan Allah": "I seek forgiveness from Allah",
        "Maha Suci Allah dengan segala puji-Nya":
          "Glory be to Allah and praise Him",
        "Maha Suci Allah Yang Maha Agung": "Glory be to Allah, the Most Great",
        "Tiada daya dan kekuatan kecuali dengan Allah":
          "There is no power and no strength except with Allah",
      };
      return translations[dhikr.translation] || dhikr.translation;
    }
    return dhikr.translation;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        {locale === "id" ? "Kumpulan Dzikir" : "Dhikr Collection"}
      </h2>

      {/* Search */}
      <div className="relative mb-4">
        <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={locale === "id" ? "Cari dzikir..." : "Search dhikr..."}
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto space-x-2 pb-4 mb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors text-white ${
              selectedCategory === cat.id
                ? "bg-primary-600"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Dhikr List - Format sesuai gambar */}
      <div className="space-y-6 max-h-96 overflow-y-auto">
        {filteredDhikr.map((dhikr) => (
          <motion.div
            key={dhikr.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-b border-gray-100 dark:border-gray-700 pb-4 last:border-0"
          >
            <div className="flex justify-between items-start mb-2">
              <p className="text-2xl font-arabic text-gray-900 dark:text-white">
                {dhikr.arabic}
              </p>
              <span className="text-primary-600 dark:text-primary-400 font-medium">
                {dhikr.count}x
              </span>
            </div>
            <p className="font-medium text-gray-800 dark:text-gray-200">
              {dhikr.latin}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {getTranslation(dhikr)}
            </p>
          </motion.div>
        ))}

        {filteredDhikr.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            {locale === "id" ? "Tidak ada dzikir ditemukan" : "No dhikr found"}
          </p>
        )}
      </div>
    </div>
  );
}
