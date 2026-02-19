import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";

export default function CountdownTimer({
  targetTime,
  prayerName,
  currentTime,
}) {
  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const { t } = useTranslation();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = currentTime || new Date();
      const [hours, minutes] = targetTime.split(":").map(Number);
      const target = new Date(now);
      target.setHours(hours, minutes, 0);

      if (target < now) {
        target.setDate(target.getDate() + 1);
      }

      const diff = target - now;
      const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
      const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secondsLeft = Math.floor((diff % (1000 * 60)) / 1000);

      return {
        hours: hoursLeft.toString().padStart(2, "0"),
        minutes: minutesLeft.toString().padStart(2, "0"),
        seconds: secondsLeft.toString().padStart(2, "0"),
      };
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 100); // Update setiap 100ms untuk lebih responsif

    return () => clearInterval(timer);
  }, [targetTime, currentTime]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-primary-600 to-primary-400 text-white rounded-2xl p-6 text-center shadow-lg"
    >
      <p className="text-lg opacity-90 mb-2">
        {t("prayer.timeUntil")} {t(`prayer.${prayerName.toLowerCase()}`)}
      </p>
      <div className="flex justify-center items-center space-x-4 font-mono">
        <div className="bg-white/20 rounded-xl px-4 py-2">
          <span className="text-4xl font-bold">{timeLeft.hours}</span>
          <span className="text-sm ml-1 opacity-80">h</span>
        </div>
        <span className="text-4xl font-bold">:</span>
        <div className="bg-white/20 rounded-xl px-4 py-2">
          <span className="text-4xl font-bold">{timeLeft.minutes}</span>
          <span className="text-sm ml-1 opacity-80">m</span>
        </div>
        <span className="text-4xl font-bold">:</span>
        <div className="bg-white/20 rounded-xl px-4 py-2">
          <span className="text-4xl font-bold">{timeLeft.seconds}</span>
          <span className="text-sm ml-1 opacity-80">s</span>
        </div>
      </div>
    </motion.div>
  );
}
