import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../hooks/useTranslation";
import QiblaCompass from "../components/Qibla/QiblaCompass";
import { getCurrentLocation } from "../utils/locationUtils";

export default function QiblaPage() {
  const { t } = useTranslation();
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    try {
      const location = await getCurrentLocation();
      setUserLocation(location);
    } catch (error) {
      console.error("Error getting location:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            🧭 {t("qibla.title")}
          </h1>
        </motion.div>

        <QiblaCompass userLocation={userLocation} />
      </div>
    </div>
  );
}
