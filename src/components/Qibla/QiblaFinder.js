import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";
import {
  CompassIcon,
  MapPinIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { calculateQiblaDirection } from "../../utils/qiblaUtils";
import { getCurrentLocation } from "../../utils/locationUtils";

export default function QiblaFinder() {
  const { t } = useTranslation();
  const [location, setLocation] = useState(null);
  const [qiblaDirection, setQiblaDirection] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    findLocation();
  }, []);

  const findLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      const loc = await getCurrentLocation();
      setLocation(loc);

      const direction = calculateQiblaDirection(loc.lat, loc.lng);
      setQiblaDirection(direction);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-center items-center h-48">
          <div className="loading-spinner" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="text-center text-red-600 dark:text-red-400">
          <p>{error}</p>
          <button
            onClick={findLocation}
            className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-xl"
          >
            {t("common.retry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <CompassIcon className="w-6 h-6 mr-2 text-primary-600" />
        {t("qibla.title")}
      </h2>

      {/* Location Info */}
      {location && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
          <div className="flex items-start space-x-3">
            <MapPinIcon className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-gray-900 dark:text-white font-medium">
                {location.city}, {location.country}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {t("qibla.coordinates")}: {location.lat.toFixed(4)}°,{" "}
                {location.lng.toFixed(4)}°
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Direction Info */}
      <div className="text-center mb-6">
        <div className="inline-block p-6 bg-primary-50 dark:bg-primary-900/20 rounded-full mb-4">
          <CompassIcon className="w-16 h-16 text-primary-600 dark:text-primary-400" />
        </div>
        <p className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
          {qiblaDirection.toFixed(1)}°
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          {t("qibla.direction")}: {getDirectionName(qiblaDirection)}
        </p>
      </div>

      {/* Visual Direction */}
      <div className="relative h-48 bg-gradient-to-r from-primary-600 to-primary-400 rounded-xl overflow-hidden mb-4">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-center">
            <p className="text-lg font-medium mb-2">📍 Ka'bah</p>
            <p className="text-2xl font-bold">{qiblaDirection.toFixed(1)}°</p>
            <p className="text-sm opacity-80 mt-2">
              {getDirectionName(qiblaDirection)}
            </p>
          </div>
        </div>

        {/* Direction Arrow */}
        <div
          className="absolute left-1/2 top-1/2 w-0.5 h-20 bg-white origin-bottom"
          style={{
            transform: `translateX(-50%) translateY(-100%) rotate(${qiblaDirection}deg)`,
            boxShadow: "0 0 20px rgba(255,255,255,0.5)",
          }}
        />
      </div>

      {/* Refresh Button */}
      <button
        onClick={findLocation}
        className="w-full flex items-center justify-center space-x-2 p-3 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      >
        <ArrowPathIcon className="w-5 h-5" />
        <span>{t("qibla.refresh")}</span>
      </button>
    </div>
  );
}

// Helper function
function getDirectionName(degrees) {
  if (degrees >= 337.5 || degrees < 22.5) return "North";
  if (degrees >= 22.5 && degrees < 67.5) return "Northeast";
  if (degrees >= 67.5 && degrees < 112.5) return "East";
  if (degrees >= 112.5 && degrees < 157.5) return "Southeast";
  if (degrees >= 157.5 && degrees < 202.5) return "South";
  if (degrees >= 202.5 && degrees < 247.5) return "Southwest";
  if (degrees >= 247.5 && degrees < 292.5) return "West";
  if (degrees >= 292.5 && degrees < 337.5) return "Northwest";
  return "North";
}
