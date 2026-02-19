import { motion } from "framer-motion";
import { useTranslation } from "../hooks/useTranslation";
import ZakatCalculator from "../components/Zakat/ZakatCalculator";
import ZakatHistory from "../components/Zakat/ZakatHistory";

export default function ZakatPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            💰 {t("zakat.title")}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ZakatCalculator />
          <ZakatHistory />
        </div>
      </div>
    </div>
  );
}
