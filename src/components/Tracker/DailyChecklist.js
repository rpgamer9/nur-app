import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircleIcon,
  FireIcon,
  TrophyIcon,
  CalendarDaysIcon,
  MoonIcon,
  SunIcon,
  SparklesIcon,
} from "@heroicons/react/24/solid";
import { useTranslation } from "../../hooks/useTranslation";
import { getTrackerData, saveTrackerData } from "../../utils/localStorage";
import {
  getCurrentRamadanDay,
  getRemainingRamadanDays,
  isCurrentlyRamadan,
  shouldResetTracker,
  formatRamadanDate,
  getRamadanStartDate,
} from "../../utils/ramadanUtils";
import toast from "react-hot-toast";

export default function DailyChecklist() {
  const { t, locale } = useTranslation();
  const [isRamadan, setIsRamadan] = useState(false);
  const [ramadanDay, setRamadanDay] = useState(0);
  const [remainingDays, setRemainingDays] = useState(0);
  const [ramadanYear, setRamadanYear] = useState(new Date().getFullYear());
  const [ramadanDates, setRamadanDates] = useState({
    start: null,
    end: null,
    days: 30,
  });

  const [checklist, setChecklist] = useState({
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false,
    tarawih: false,
    tadarus: false,
    charity: false,
  });

  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [totalCompletedDays, setTotalCompletedDays] = useState(0);
  const [history, setHistory] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkRamadanStatus();
    loadChecklist();
  }, []);

  // Update status setiap hari
  useEffect(() => {
    const interval = setInterval(() => {
      checkRamadanStatus();
    }, 3600000); // Cek setiap jam

    return () => clearInterval(interval);
  }, []);

  const checkRamadanStatus = () => {
    const ramadanActive = isCurrentlyRamadan();
    setIsRamadan(ramadanActive);

    if (ramadanActive) {
      const day = getCurrentRamadanDay();
      const remaining = getRemainingRamadanDays();
      const year = new Date().getFullYear();
      const dates = getRamadanStartDate(year);

      setRamadanDay(day);
      setRemainingDays(remaining);
      setRamadanYear(year);
      setRamadanDates(dates);
    }
  };

  const loadChecklist = async () => {
    setIsLoading(true);
    const data = await getTrackerData();
    const today = new Date().toDateString();
    const currentYear = new Date().getFullYear();

    // Cek apakah perlu reset untuk tahun baru
    if (shouldResetTracker(data.lastUpdated)) {
      // Reset untuk Ramadan tahun baru
      setChecklist({
        fajr: false,
        dhuhr: false,
        asr: false,
        maghrib: false,
        isha: false,
        tarawih: false,
        tadarus: false,
        charity: false,
      });
      setStreak(0);
      setMaxStreak(0);
      setTotalCompletedDays(0);
      setHistory({});

      // Simpan reset
      await saveTrackerData({
        date: today,
        checklist: checklist,
        streak: 0,
        maxStreak: 0,
        totalCompletedDays: 0,
        history: {},
        lastUpdated: new Date().toISOString(),
        ramadanYear: currentYear,
      });
    } else {
      // Load data yang ada
      if (data.history) setHistory(data.history);
      if (data.streak) setStreak(data.streak);
      if (data.maxStreak) setMaxStreak(data.maxStreak);
      if (data.totalCompletedDays)
        setTotalCompletedDays(data.totalCompletedDays);

      // Cek apakah hari ini sudah diisi
      if (data.date === today) {
        setChecklist(data.checklist || checklist);
      }
    }

    setIsLoading(false);
  };

  const toggleItem = (item) => {
    setChecklist((prev) => {
      const newChecklist = { ...prev, [item]: !prev[item] };
      return newChecklist;
    });
  };

  const isAllPrayersCompleted = () => {
    return (
      checklist.fajr &&
      checklist.dhuhr &&
      checklist.asr &&
      checklist.maghrib &&
      checklist.isha
    );
  };

  const isAllIbadahCompleted = () => {
    return Object.values(checklist).every((value) => value === true);
  };

  const calculateDailyProgress = () => {
    const total = Object.keys(checklist).length;
    const completed = Object.values(checklist).filter(Boolean).length;
    return Math.round((completed / total) * 100);
  };

  const calculateRamadanProgress = () => {
    if (!isRamadan || ramadanDates.days === 0) return 0;
    return Math.round((totalCompletedDays / ramadanDates.days) * 100);
  };

  const saveProgress = async () => {
    const today = new Date().toDateString();
    const allPrayersCompleted = isAllPrayersCompleted();
    const allIbadahCompleted = isAllIbadahCompleted();

    let newStreak = streak;
    let newTotalCompletedDays = totalCompletedDays;

    // Hanya hitung streak jika sedang Ramadan
    if (isRamadan) {
      if (allIbadahCompleted) {
        newStreak = streak + 1;
        setStreak(newStreak);

        // Update max streak
        if (newStreak > maxStreak) {
          setMaxStreak(newStreak);
        }

        // Update total completed days
        if (!history[today]?.completed) {
          newTotalCompletedDays = totalCompletedDays + 1;
          setTotalCompletedDays(newTotalCompletedDays);
        }

        // Tampilkan pesan sesuai progress
        if (newStreak === ramadanDates.days) {
          toast.success(
            <div className="text-center">
              <SparklesIcon className="w-8 h-8 mx-auto text-yellow-500 mb-2" />
              <p className="font-bold">
                🎉 {t("tracker.completedFullRamadan")}!
              </p>
              <p className="text-sm mt-1">
                Ramadan {ramadanYear} - Day {ramadanDay}/30
              </p>
            </div>,
            { duration: 6000 },
          );
        } else {
          toast.success(
            <div className="flex items-center space-x-2">
              <FireIcon className="w-5 h-5 text-orange-500" />
              <span>
                {t("tracker.dayCompleted")} {ramadanDay}/30! 🔥
              </span>
            </div>,
          );
        }
      } else if (allPrayersCompleted && !allIbadahCompleted) {
        toast.success(`${t("tracker.prayersCompleted")} 💫`);
      }
    } else {
      toast.success(t("tracker.progressSaved"));
    }

    // Update history
    const newHistory = {
      ...history,
      [today]: {
        checklist,
        completed: allIbadahCompleted,
        prayersCompleted: allPrayersCompleted,
        ramadanDay: isRamadan ? ramadanDay : 0,
        date: today,
        timestamp: new Date().toISOString(),
      },
    };

    const data = {
      date: today,
      checklist,
      streak: newStreak,
      maxStreak: Math.max(newStreak, maxStreak),
      totalCompletedDays: newTotalCompletedDays,
      history: newHistory,
      lastUpdated: new Date().toISOString(),
      ramadanYear: isRamadan ? ramadanYear : null,
    };

    const saved = await saveTrackerData(data);
    if (saved) {
      setHistory(newHistory);
    }
  };

  // Get motivational message based on streak
  const getMotivationMessage = () => {
    if (!isRamadan) return null;

    if (streak === 0) return t("tracker.motivation.start");
    if (streak === 10) return t("tracker.motivation.tenthDay");
    if (streak === 20) return t("tracker.motivation.twentyDay");
    if (streak === 29) return t("tracker.motivation.lastDay");
    if (streak > 20) return t("tracker.motivation.almostThere");

    return null;
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading-spinner" />
      </div>
    );
  }

  // Jika tidak sedang Ramadan
  if (!isRamadan) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm text-center">
        <MoonIcon className="w-16 h-16 mx-auto text-primary-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t("tracker.notRamadan")}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {t("tracker.ramadanComing")}
        </p>
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4">
          <p className="text-primary-700 dark:text-primary-300">
            {t("tracker.nextRamadan")}:{" "}
            {ramadanDates.start || "18 February 2026"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-4 text-white"
        >
          <CalendarDaysIcon className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-sm opacity-90">{t("tracker.ramadanDay")}</p>
          <p className="text-2xl font-bold">
            {ramadanDay}/{ramadanDates.days}
          </p>
          <p className="text-xs opacity-75 mt-1">Ramadan {ramadanYear}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-4 text-white"
        >
          <FireIcon className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-sm opacity-90">{t("tracker.currentStreak")}</p>
          <p className="text-2xl font-bold">
            {streak} {t("tracker.days")}
          </p>
          {remainingDays > 0 && (
            <p className="text-xs opacity-75 mt-1">
              {remainingDays} {t("tracker.daysLeft")}
            </p>
          )}
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl p-4 text-white"
        >
          <TrophyIcon className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-sm opacity-90">{t("tracker.bestStreak")}</p>
          <p className="text-2xl font-bold">
            {maxStreak} {t("tracker.days")}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl p-4 text-white"
        >
          <CheckCircleIcon className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-sm opacity-90">{t("tracker.completedDays")}</p>
          <p className="text-2xl font-bold">
            {totalCompletedDays}/{ramadanDates.days}
          </p>
        </motion.div>
      </div>

      {/* Motivation Message */}
      {getMotivationMessage() && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-4 text-center"
        >
          <SparklesIcon className="w-6 h-6 mx-auto mb-2" />
          <p className="font-medium">{getMotivationMessage()}</p>
        </motion.div>
      )}

      {/* Main Tracker Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t("tracker.dailyChecklist")}
          </h2>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {new Date().toLocaleDateString(
              locale === "id" ? "id-ID" : "en-US",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              },
            )}
          </div>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4 mb-6">
          <div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>{t("tracker.dailyProgress")}</span>
              <span>{calculateDailyProgress()}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${calculateDailyProgress()}%` }}
                className="bg-primary-600 h-2 rounded-full"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>{t("tracker.ramadanProgress")}</span>
              <span>{calculateRamadanProgress()}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${calculateRamadanProgress()}%` }}
                className="bg-emerald-500 h-2 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">
            {t("tracker.fardhPrayers")}
          </h3>
          {["fajr", "dhuhr", "asr", "maghrib", "isha"].map((prayer) => (
            <motion.button
              key={prayer}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleItem(prayer)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-gray-700 dark:text-gray-300">
                {t(`tracker.${prayer}`)}
              </span>
              {checklist[prayer] ? (
                <CheckCircleIcon className="w-6 h-6 text-green-500" />
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-500" />
              )}
            </motion.button>
          ))}

          <h3 className="font-medium text-gray-700 dark:text-gray-300 mt-4">
            {t("tracker.sunnahCharity")}
          </h3>
          {["tarawih", "tadarus", "charity"].map((item) => (
            <motion.button
              key={item}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleItem(item)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-gray-700 dark:text-gray-300">
                {t(`tracker.${item}`)}
              </span>
              {checklist[item] ? (
                <CheckCircleIcon className="w-6 h-6 text-green-500" />
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-500" />
              )}
            </motion.button>
          ))}
        </div>

        {/* Save Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={saveProgress}
          className="w-full mt-6 bg-gradient-to-r from-primary-600 to-primary-400 text-white font-medium py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          {t("tracker.saveProgress")}
        </motion.button>
      </div>

      {/* Milestones */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <TrophyIcon className="w-5 h-5 mr-2 text-yellow-500" />
          {t("tracker.milestones")}
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {[10, 20, 30].map((target) => (
            <div
              key={target}
              className={`text-center p-3 rounded-xl ${
                totalCompletedDays >= target
                  ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 ring-2 ring-green-500"
                  : totalCompletedDays >= target - 5
                    ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
              }`}
            >
              <p className="text-sm font-bold">
                {target} {t("tracker.days")}
              </p>
              {totalCompletedDays >= target ? (
                <CheckCircleIcon className="w-5 h-5 mx-auto mt-1" />
              ) : (
                <p className="text-xs mt-1">
                  {target - totalCompletedDays} {t("tracker.left")}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
