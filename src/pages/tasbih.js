import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../hooks/useTranslation";
import DigitalTasbih from "../components/Tasbih/DigitalTasbih";
import DhikrList from "../components/Tasbih/DhikrList";
import { SparklesIcon, BookOpenIcon } from "@heroicons/react/24/outline";

export default function TasbihPage() {
  const { t, locale } = useTranslation();
  const [mode, setMode] = useState("tasbih");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            📿 {locale === "id" ? "Tasbih Digital" : "Digital Tasbih"}
          </h1>
        </motion.div>

        {/* Mode Toggle */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setMode("tasbih")}
            className={`flex-1 py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors ${
              mode === "tasbih"
                ? "bg-primary-600 text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
            }`}
          >
            <SparklesIcon className="w-5 h-5" />
            <span>{locale === "id" ? "Tasbih" : "Tasbih"}</span>
          </button>
          <button
            onClick={() => setMode("dhikr")}
            className={`flex-1 py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors ${
              mode === "dhikr"
                ? "bg-primary-600 text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
            }`}
          >
            <BookOpenIcon className="w-5 h-5" />
            <span>
              {locale === "id" ? "Kumpulan Dzikir" : "Dhikr Collection"}
            </span>
          </button>
        </div>

        {mode === "tasbih" ? <DigitalTasbih /> : <DhikrList />}
      </div>
    </div>
  );
}
