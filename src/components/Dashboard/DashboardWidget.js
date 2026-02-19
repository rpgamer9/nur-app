import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTranslation } from '../../hooks/useTranslation';
import { 
  SunIcon,
  MoonIcon,
  CalendarIcon,
  MapPinIcon,
  ChevronRightIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';
import { getCurrentHijriDate } from '../../utils/calendarUtils';
import { getCurrentLocation } from '../../utils/locationUtils';

export default function DashboardWidget() {
  const { t, locale } = useTranslation();
  const [date, setDate] = useState(new Date());
  const [hijriDate, setHijriDate] = useState(null);
  const [location, setLocation] = useState(null);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = date.getHours();
    if (hour < 12) setGreeting('Selamat Pagi');
    else if (hour < 15) setGreeting('Selamat Siang');
    else if (hour < 18) setGreeting('Selamat Sore');
    else setGreeting('Selamat Malam');

    loadData();
  }, []);

  const loadData = async () => {
    const hijri = await getCurrentHijriDate();
    setHijriDate(hijri);

    try {
      const loc = await getCurrentLocation();
      setLocation(loc);
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-600 to-primary-400 rounded-2xl p-6 text-white shadow-lg">
      {/* Greeting */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-lg opacity-90">{greeting},</p>
          <p className="text-2xl font-bold">User</p>
        </div>
        <div className="bg-white/20 p-3 rounded-full">
          <SunIcon className="w-6 h-6" />
        </div>
      </div>

      {/* Date & Location */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center space-x-2 opacity-90">
          <CalendarIcon className="w-4 h-4" />
          <span className="text-sm">
            {date.toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
        </div>
        
        {hijriDate && (
          <div className="flex items-center space-x-2 opacity-80 text-sm">
            <SparklesIcon className="w-4 h-4" />
            <span>
              {hijriDate.day} {hijriDate.month.en} {hijriDate.year} H
            </span>
          </div>
        )}
        
        {location && (
          <div className="flex items-center space-x-2 opacity-80 text-sm">
            <MapPinIcon className="w-4 h-4" />
            <span>{location.city}, {location.country}</span>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/qibla">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 rounded-xl p-3 backdrop-blur-sm cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">🧭 Kiblat</span>
              <ChevronRightIcon className="w-4 h-4" />
            </div>
          </motion.div>
        </Link>
        
        <Link href="/tasbih">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 rounded-xl p-3 backdrop-blur-sm cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">📿 Tasbih</span>
              <ChevronRightIcon className="w-4 h-4" />
            </div>
          </motion.div>
        </Link>
        
        <Link href="/zakat">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 rounded-xl p-3 backdrop-blur-sm cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">💰 Zakat</span>
              <ChevronRightIcon className="w-4 h-4" />
            </div>
          </motion.div>
        </Link>
        
        <Link href="/mosque">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 rounded-xl p-3 backdrop-blur-sm cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">🕌 Masjid</span>
              <ChevronRightIcon className="w-4 h-4" />
            </div>
          </motion.div>
        </Link>
      </div>
    </div>
  );
}