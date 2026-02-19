import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SparklesIcon, ClockIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "../../hooks/useTranslation";

// Data dzikir dengan satu bahasa sesuai pilihan
const DZIKIR_LIST_EN = [
  {
    id: 1,
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhanallah",
    translation: "Glory be to Allah",
    count: 33,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    translation: "Praise be to Allah",
    count: 33,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Allah is the Greatest",
    count: 33,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 4,
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
    latin: "La ilaha illallah",
    translation: "There is no god but Allah",
    count: 100,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 5,
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    latin: "Astaghfirullah",
    translation: "I seek forgiveness from Allah",
    count: 100,
    color: "from-yellow-500 to-amber-500",
  },
];

const DZIKIR_LIST_ID = [
  {
    id: 1,
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhanallah",
    translation: "Maha Suci Allah",
    count: 33,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    translation: "Segala Puji Bagi Allah",
    count: 33,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Allah Maha Besar",
    count: 33,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 4,
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
    latin: "La ilaha illallah",
    translation: "Tiada Tuhan Selain Allah",
    count: 100,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 5,
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    latin: "Astaghfirullah",
    translation: "Aku Memohon Ampunan Allah",
    count: 100,
    color: "from-yellow-500 to-amber-500",
  },
];

export default function DigitalTasbih() {
  const { t, locale } = useTranslation();
  const DZIKIR_LIST = locale === "id" ? DZIKIR_LIST_ID : DZIKIR_LIST_EN;

  const [selectedDzikir, setSelectedDzikir] = useState(DZIKIR_LIST[0]);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    setTarget(selectedDzikir.count);
    setCount(0);
  }, [selectedDzikir]);

  const loadHistory = () => {
    const saved = localStorage.getItem("tasbih-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  };

  const handleTap = () => {
    if (count < target) {
      const newCount = count + 1;
      setCount(newCount);

      if (window.navigator.vibrate) {
        window.navigator.vibrate(50);
      }

      if (newCount === target) {
        // Save to history
        const newHistory = [
          {
            date: new Date().toISOString(),
            dzikir: selectedDzikir.latin,
            count: target,
          },
          ...history.slice(0, 9),
        ];

        setHistory(newHistory);
        localStorage.setItem("tasbih-history", JSON.stringify(newHistory));

        // Celebration effect
        if (buttonRef.current) {
          buttonRef.current.classList.add("animate-pulse");
          setTimeout(() => {
            buttonRef.current.classList.remove("animate-pulse");
          }, 1000);
        }
      }
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  const progress = (count / target) * 100;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString(locale === "id" ? "id-ID" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <SparklesIcon className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {locale === "id" ? "Tasbih Digital" : "Digital Tasbih"}
          </h2>
        </div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center"
        >
          <ClockIcon className="w-4 h-4 mr-1" />
          {showHistory
            ? locale === "id"
              ? "Sembunyikan"
              : "Hide"
            : locale === "id"
              ? "Riwayat"
              : "History"}
        </button>
      </div>

      {/* Dzikir Selection - Grid untuk tampilan seperti di gambar */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
        {DZIKIR_LIST.map((dzikir) => (
          <button
            key={dzikir.id}
            onClick={() => setSelectedDzikir(dzikir)}
            className={`px-3 py-2 rounded-xl text-sm transition-colors text-white ${
              selectedDzikir.id === dzikir.id
                ? `bg-gradient-to-r ${dzikir.color}`
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            {dzikir.latin}
          </button>
        ))}
      </div>

      {/* Main Display - Sesuai gambar */}
      <div className="text-center mb-6">
        <p className="text-5xl font-arabic mb-4 text-gray-900 dark:text-white">
          {selectedDzikir.arabic}
        </p>
        <p className="text-xl font-medium text-gray-700 dark:text-gray-300 mb-2">
          {selectedDzikir.latin}
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {selectedDzikir.translation}
        </p>
      </div>

      {/* Counter Button */}
      <motion.button
        ref={buttonRef}
        whileTap={{ scale: 0.95 }}
        onClick={handleTap}
        className="relative w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 text-white shadow-lg flex flex-col items-center justify-center"
      >
        <span className="text-6xl font-bold">{count}</span>
        <span className="text-lg opacity-80">/ {target}</span>

        {/* Progress Circle */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="4"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeDasharray={2 * Math.PI * 88}
            strokeDashoffset={2 * Math.PI * 88 * (1 - progress / 100)}
            className="transition-all duration-300"
          />
        </svg>
      </motion.button>

      {/* Reset Button */}
      <button
        onClick={resetCount}
        className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      >
        {locale === "id" ? "Reset" : "Reset"}
      </button>

      {/* History Section */}
      {showHistory && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
        >
          <h3 className="font-medium text-gray-900 dark:text-white mb-3">
            {locale === "id" ? "Riwayat" : "History"}
          </h3>
          {history.length > 0 ? (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {history.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-sm"
                >
                  <span className="text-gray-700 dark:text-gray-300">
                    {item.dzikir}
                  </span>
                  <span className="text-primary-600 dark:text-primary-400 font-medium">
                    {item.count}x
                  </span>
                  <span className="text-gray-500 dark:text-gray-500 text-xs">
                    {formatDate(item.date)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-4">
              {locale === "id" ? "Belum ada riwayat" : "No history yet"}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
