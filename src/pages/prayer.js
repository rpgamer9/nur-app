import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../hooks/useTranslation";
import {
  getPrayerTimes,
  METHOD_INFO,
  HIGH_LATITUDE_EXPLANATION,
} from "../utils/api";
import { getTrackerData, saveTrackerData } from "../utils/localStorage";
import PrayerCard from "../components/PrayerTimes/PrayerCard";
import CountdownTimer from "../components/PrayerTimes/CountdownTimer";
import CitySearch from "../components/PrayerTimes/CitySearch";
import {
  InformationCircleIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import { useHijriDate } from "../hooks/useHijriDate";
import { getHijriMonthName } from "../utils/calendarUtils";

// Mock data untuk fallback jika API error
const MOCK_PRAYER_TIMES = {
  timings: {
    Fajr: "04:30",
    Sunrise: "05:45",
    Dhuhr: "12:00",
    Asr: "15:15",
    Maghrib: "18:00",
    Isha: "19:15",
    Imsak: "04:15",
  },
  date: {
    readable: new Date().toLocaleDateString("en-US"),
    hijri: {
      date: "1 Ramadan 1446",
      month: { en: "Ramadan" },
    },
  },
  meta: {
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    method: { id: 2, name: "ISNA" },
  },
};

export default function Prayer() {
  const { t, locale } = useTranslation();
  const [prayerTimes, setPrayerTimes] = useState(MOCK_PRAYER_TIMES);
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [completedPrayers, setCompletedPrayers] = useState({});
  const [nextPrayer, setNextPrayer] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState({
    city: "Jakarta",
    country: "Indonesia",
    countryCode: "ID",
  });
  const [showMethodInfo, setShowMethodInfo] = useState(false);
  const [methodDetails, setMethodDetails] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [apiError, setApiError] = useState(false);

  // Hook untuk Hijriah - dipanggil di DALAM component
  const {
    hijriDate: hijriDateData,
    loading: hijriLoading,
    isRamadan: isRamadanToday,
  } = useHijriDate(selectedLocation.countryCode || "ID");

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Load prayer times saat pertama kali
  useEffect(() => {
    loadPrayerTimes(selectedLocation);
    loadCompletedPrayers();
  }, []);

  // Update next prayer setiap kali waktu berubah
  useEffect(() => {
    if (prayerTimes) {
      findNextPrayer();
      if (prayerTimes.meta?.method) {
        setMethodDetails(
          METHOD_INFO[prayerTimes.meta.method.id] || METHOD_INFO[2],
        );
      }
    }
  }, [prayerTimes, currentTime]);

  const loadPrayerTimes = async (location) => {
    setLoading(true);
    setApiError(false);

    try {
      console.log("Loading prayer times for:", location);

      const times = await Promise.race([
        getPrayerTimes(location.city, location.country, location.countryCode, {
          highLatitudeRule: 2,
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), 5000),
        ),
      ]);

      if (times) {
        console.log("Prayer times loaded:", times);
        setPrayerTimes(times);
        setApiError(false);
      } else {
        console.log("Using mock data");
        setPrayerTimes({
          ...MOCK_PRAYER_TIMES,
          location: { city: location.city, country: location.country },
        });
        setApiError(true);
      }
    } catch (error) {
      console.error("Error loading prayer times:", error);
      setPrayerTimes({
        ...MOCK_PRAYER_TIMES,
        location: { city: location.city, country: location.country },
      });
      setApiError(true);
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  };

  const loadCompletedPrayers = async () => {
    try {
      const data = await getTrackerData();
      if (data.checklist) {
        setCompletedPrayers(data.checklist);
      }
    } catch (error) {
      console.error("Error loading completed prayers:", error);
    }
  };

  const togglePrayer = async (prayer) => {
    const newCompleted = {
      ...completedPrayers,
      [prayer.toLowerCase()]: !completedPrayers[prayer.toLowerCase()],
    };
    setCompletedPrayers(newCompleted);

    try {
      const trackerData = await getTrackerData();
      trackerData.checklist = newCompleted;
      await saveTrackerData(trackerData);
    } catch (error) {
      console.error("Error saving prayer completion:", error);
    }
  };

  const findNextPrayer = () => {
    if (!prayerTimes?.timings) return;

    const now = currentTime;
    const prayers = [
      { name: "Fajr", time: prayerTimes.timings.Fajr },
      { name: "Sunrise", time: prayerTimes.timings.Sunrise },
      { name: "Dhuhr", time: prayerTimes.timings.Dhuhr },
      { name: "Asr", time: prayerTimes.timings.Asr },
      { name: "Maghrib", time: prayerTimes.timings.Maghrib },
      { name: "Isha", time: prayerTimes.timings.Isha },
    ];

    const currentTimeStr =
      now.getHours().toString().padStart(2, "0") +
      ":" +
      now.getMinutes().toString().padStart(2, "0");

    for (let prayer of prayers) {
      if (prayer.time > currentTimeStr) {
        setNextPrayer(prayer);
        return;
      }
    }

    setNextPrayer(prayers[0]);
  };

  const handleCitySelect = (location) => {
    setSelectedLocation(location);
    setLoading(true);
    loadPrayerTimes(location);
  };

  const formatLocalTime = () => {
    return currentTime.toLocaleTimeString(locale === "id" ? "id-ID" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: locale === "en",
    });
  };

  if (initialLoad && loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl mb-4"></div>
            <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const prayerList = [
    { name: "Fajr", time: prayerTimes?.timings?.Fajr },
    { name: "Sunrise", time: prayerTimes?.timings?.Sunrise },
    { name: "Dhuhr", time: prayerTimes?.timings?.Dhuhr },
    { name: "Asr", time: prayerTimes?.timings?.Asr },
    { name: "Maghrib", time: prayerTimes?.timings?.Maghrib },
    { name: "Isha", time: prayerTimes?.timings?.Isha },
  ];

  const isHighLatitude =
    selectedLocation.countryCode &&
    ["US", "CA", "GB", "DE", "FR", "SE", "NO", "FI", "DK", "IS", "RU"].includes(
      selectedLocation.countryCode,
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t("prayer.title")}
          </h1>

          {/* City Search */}
          <CitySearch
            onSelectCity={handleCitySelect}
            initialCity={selectedLocation.city}
            initialCountry={selectedLocation.country}
          />

          {/* Local Time Display */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
              <GlobeAltIcon className="w-4 h-4 mr-1" />
              {selectedLocation.city}, {selectedLocation.country}
              {prayerTimes?.meta?.timezone && (
                <span className="ml-2 text-xs opacity-75">
                  ({prayerTimes.meta.timezone})
                </span>
              )}
            </div>
            <div className="text-lg font-mono text-primary-600 dark:text-primary-400">
              {formatLocalTime()}
            </div>
          </div>

          {/* API Error Warning */}
          {apiError && (
            <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 text-sm rounded-lg">
              ⚠️ Using offline data. Some times may not be accurate.
            </div>
          )}
        </motion.div>

        {/* High Latitude Info */}
        {isHighLatitude && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-300 flex items-start"
          >
            <InformationCircleIcon className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
            <p>
              {HIGH_LATITUDE_EXPLANATION[locale] ||
                HIGH_LATITUDE_EXPLANATION.en}
            </p>
          </motion.div>
        )}

        {/* Method Info */}
        {methodDetails && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4"
          >
            <button
              onClick={() => setShowMethodInfo(!showMethodInfo)}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 flex items-center"
            >
              <InformationCircleIcon className="w-4 h-4 mr-1" />
              {t("prayer.calculationMethod")}: {methodDetails.name}
            </button>

            {showMethodInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm"
              >
                <p className="font-medium text-gray-900 dark:text-white">
                  {methodDetails.name}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {t("prayer.usedIn")}: {methodDetails.regions?.join(", ")}
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Next Prayer Countdown */}
        {nextPrayer && (
          <div className="mb-8">
            <CountdownTimer
              targetTime={nextPrayer.time}
              prayerName={nextPrayer.name}
              currentTime={currentTime}
            />
          </div>
        )}

        {/* Loading Overlay untuk saat ganti kota */}
        {loading && (
          <div className="mb-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-center">
            <div className="loading-spinner w-6 h-6 mx-auto mb-2" />
            <p className="text-primary-600 dark:text-primary-400">
              {t("common.loading")}...
            </p>
          </div>
        )}

        {/* Prayer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {prayerList.map((prayer, index) => (
            <motion.div
              key={prayer.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PrayerCard
                name={prayer.name}
                time={prayer.time}
                isNext={nextPrayer?.name === prayer.name}
                isCompleted={
                  completedPrayers[prayer.name.toLowerCase()] || false
                }
                onToggle={() => togglePrayer(prayer.name)}
              />
            </motion.div>
          ))}
        </div>

        {/* Gregorian & Hijri Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center"
        >
          {/* Gregorian Date */}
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

          {/* Hijri Date */}
          {hijriDateData && !hijriLoading && (
            <div className="mt-2">
              <p className="text-lg font-medium text-primary-600 dark:text-primary-400">
                {hijriDateData.day}{" "}
                {getHijriMonthName(hijriDateData.month.number, locale)}{" "}
                {hijriDateData.year} H
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {hijriDateData.date}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
