import { motion } from "framer-motion";
import { useTranslation } from "../hooks/useTranslation";
import DailyChecklist from "../components/Tracker/DailyChecklist";
import IslamicCalendar from "../components/Calendar/IslamicCalendar";

export default function Tracker() {
  const { t, locale } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t("tracker.title")}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {new Date().toLocaleDateString(
              locale === "id" ? "id-ID" : "en-US",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              },
            )}
          </p>
        </motion.div>

        {/* Islamic Calendar Widget */}
        <div className="mb-6">
          <IslamicCalendar countryCode="ID" />
        </div>

        <DailyChecklist />
      </div>
    </div>
  );
}
