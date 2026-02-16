import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircleIcon, FireIcon } from '@heroicons/react/24/solid'
import { useTranslation } from '../../hooks/useTranslation'
import { getTrackerData, saveTrackerData } from '../../utils/localStorage'
import toast from 'react-hot-toast'

export default function DailyChecklist() {
  const { t } = useTranslation()
  const [checklist, setChecklist] = useState({
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false,
    tarawih: false,
    tadarus: false,
    charity: false,
  })
  const [streak, setStreak] = useState(0)
  const [date, setDate] = useState(new Date().toDateString())

  useEffect(() => {
    loadChecklist()
  }, [])

  const loadChecklist = async () => {
    const data = await getTrackerData()
    const today = new Date().toDateString()
    
    if (data.date === today) {
      setChecklist(data.checklist || checklist)
      setStreak(data.streak || 0)
    } else {
      // Reset untuk hari baru
      setChecklist({
        fajr: false,
        dhuhr: false,
        asr: false,
        maghrib: false,
        isha: false,
        tarawih: false,
        tadarus: false,
        charity: false,
      })
    }
  }

  const toggleItem = (item) => {
    setChecklist(prev => {
      const newChecklist = { ...prev, [item]: !prev[item] }
      return newChecklist
    })
  }

  const saveProgress = async () => {
    const allPrayersCompleted = 
      checklist.fajr && checklist.dhuhr && checklist.asr && 
      checklist.maghrib && checklist.isha

    let newStreak = streak
    
    if (allPrayersCompleted) {
      newStreak = streak + 1
      setStreak(newStreak)
      toast.success(t('tracker.completed') + '! 🌙')
    }

    const data = {
      date: new Date().toDateString(),
      checklist,
      streak: newStreak,
    }

    const saved = await saveTrackerData(data)
    if (saved) {
      toast.success(t('tracker.save'))
    }
  }

  const calculateProgress = () => {
    const total = Object.keys(checklist).length
    const completed = Object.values(checklist).filter(Boolean).length
    return Math.round((completed / total) * 100)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t('tracker.title')}
          </h2>
          <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-400">
            <FireIcon className="w-6 h-6" />
            <span className="font-bold">{streak} {t('tracker.streak')}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Progress</span>
            <span>{calculateProgress()}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${calculateProgress()}%` }}
              className="bg-primary-600 h-2 rounded-full"
            />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">
            {t('tracker.prayers')}
          </h3>
          {['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map((prayer) => (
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
            Sunnah & Amal Lainnya
          </h3>
          {['tarawih', 'tadarus', 'charity'].map((item) => (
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

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={saveProgress}
          className="w-full mt-6 bg-gradient-to-r from-primary-600 to-primary-400 text-white font-medium py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          {t('tracker.save')}
        </motion.button>
      </div>
    </div>
  )
}