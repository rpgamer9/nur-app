import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "../../hooks/useTranslation";
import { getCurrentHijriDate } from "../../utils/calendarUtils";

export default function IslamicCalendar() {
  const { t, locale } = useTranslation();
  const [hijriDate, setHijriDate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHijriDate();
  }, []);

  const loadHijriDate = async () => {
    const hijri = await getCurrentHijriDate();
    setHijriDate(hijri);
    setLoading(false);
  };

  const formatGregorianDate = () => {
    return new Date().toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary-600 to-primary-400 rounded-2xl p-6 text-white shadow-lg"
    >
      <div className="flex items-center space-x-2 mb-4">
        <CalendarIcon className="w-5 h-5 opacity-80" />
        <span className="text-sm opacity-80">Islamic Calendar</span>
      </div>

      <div className="text-center">
        <p className="text-lg opacity-90 mb-2">{formatGregorianDate()}</p>

        <p className="text-3xl font-bold mb-2">
          {hijriDate.day} {hijriDate.month.en} {hijriDate.year} H
        </p>

        <p className="text-xl font-arabic opacity-80">
          {hijriDate.day} {hijriDate.month.ar} {hijriDate.year}
        </p>
      </div>
    </motion.div>
  );
}
