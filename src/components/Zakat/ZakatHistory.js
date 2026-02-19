import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";
import {
  ClockIcon,
  TrashIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

export default function ZakatHistory() {
  const { t, locale } = useTranslation();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    count: 0,
    average: 0,
  });

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [history]);

  const loadHistory = () => {
    const saved = localStorage.getItem("zakat-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  };

  const calculateStats = () => {
    if (history.length === 0) {
      setStats({ total: 0, count: 0, average: 0 });
      return;
    }

    const total = history.reduce((sum, item) => sum + (item.amount || 0), 0);
    setStats({
      total,
      count: history.length,
      average: total / history.length,
    });
  };

  const deleteHistory = (index) => {
    const newHistory = history.filter((_, i) => i !== index);
    setHistory(newHistory);
    localStorage.setItem("zakat-history", JSON.stringify(newHistory));
  };

  const clearAllHistory = () => {
    if (window.confirm(t("zakat.confirmClear"))) {
      setHistory([]);
      localStorage.removeItem("zakat-history");
    }
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `zakat-history-${new Date().toISOString().split("T")[0]}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <ClockIcon className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t("zakat.history")}
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={exportHistory}
            className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-lg"
            title={t("common.export")}
          >
            <ArrowDownTrayIcon className="w-5 h-5" />
          </button>
          {history.length > 0 && (
            <button
              onClick={clearAllHistory}
              className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 rounded-lg"
              title={t("common.clearAll")}
            >
              <TrashIcon className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      {history.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              {t("zakat.total")}
            </p>
            <p className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {formatCurrency(stats.total)}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              {t("zakat.count")}
            </p>
            <p className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {stats.count}x
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
              {t("zakat.average")}
            </p>
            <p className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {formatCurrency(stats.average)}
            </p>
          </div>
        </div>
      )}

      {/* History List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {history.length > 0 ? (
          history.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="group relative p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {item.type
                      ? t(`zakat.${item.type}`)
                      : t("zakat.calculation")}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {formatDate(item.date)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-primary-600 dark:text-primary-400 font-bold">
                    {formatCurrency(item.amount)}
                  </p>
                  {item.nisab && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {t("zakat.nisab")}: {formatCurrency(item.nisab)}
                    </p>
                  )}
                </div>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => deleteHistory(index)}
                className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
              >
                <TrashIcon className="w-4 h-4 text-red-600 dark:text-red-400" />
              </button>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-12">
            <ChartBarIcon className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
            <p className="text-gray-500 dark:text-gray-400">
              {t("zakat.noHistory")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
