import { motion } from 'framer-motion'
import { CheckCircleIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid'
import { useTranslation } from '../../hooks/useTranslation'

export default function PrayerCard({ name, time, isNext, isCompleted, onToggle }) {
  const { t } = useTranslation()

  // Warna berdasarkan waktu sholat
  const getPrayerColor = (prayerName) => {
    const colors = {
      fajr: 'from-blue-400 to-blue-600',
      sunrise: 'from-orange-400 to-yellow-500',
      dhuhr: 'from-yellow-400 to-orange-500',
      asr: 'from-green-400 to-teal-500',
      maghrib: 'from-orange-500 to-red-500',
      isha: 'from-indigo-400 to-purple-600',
      imsak: 'from-gray-400 to-gray-600',
    }
    return colors[prayerName.toLowerCase()] || 'from-primary-400 to-primary-600'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`relative p-4 rounded-2xl bg-gradient-to-r ${getPrayerColor(name)} text-white overflow-hidden ${
        isNext ? 'ring-4 ring-white dark:ring-gray-800 ring-offset-2 ring-offset-transparent' : ''
      }`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-8 -mt-8" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-medium opacity-90">{t(`prayer.${name.toLowerCase()}`)}</h3>
            <p className="text-3xl font-bold mt-1">{time}</p>
          </div>
          
          <button
            onClick={() => onToggle(name)}
            className="focus:outline-none"
          >
            {isCompleted ? (
              <CheckCircleSolid className="w-8 h-8 text-white" />
            ) : (
              <CheckCircleIcon className="w-8 h-8 text-white opacity-50 hover:opacity-100 transition-opacity" />
            )}
          </button>
        </div>
        
        {isNext && (
          <div className="mt-2 text-sm font-medium bg-white/20 rounded-full px-3 py-1 inline-block">
            {t('prayer.nextPrayer')}
          </div>
        )}
      </div>
    </motion.div>
  )
}