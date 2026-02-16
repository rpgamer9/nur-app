import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '../hooks/useTranslation'
import { getPrayerTimes } from '../utils/api'
import { getTrackerData, saveTrackerData } from '../utils/localStorage'
import PrayerCard from '../components/PrayerTimes/PrayerCard'
import CountdownTimer from '../components/PrayerTimes/CountdownTimer'

export default function Prayer() {
  const { t } = useTranslation()
  const [prayerTimes, setPrayerTimes] = useState(null)
  const [loading, setLoading] = useState(true)
  const [completedPrayers, setCompletedPrayers] = useState({})
  const [nextPrayer, setNextPrayer] = useState(null)

  useEffect(() => {
    loadPrayerTimes()
    loadCompletedPrayers()
  }, [])

  useEffect(() => {
    if (prayerTimes) {
      findNextPrayer()
    }
  }, [prayerTimes, completedPrayers])

  const loadPrayerTimes = async () => {
    setLoading(true)
    const times = await getPrayerTimes()
    setPrayerTimes(times)
    setLoading(false)
  }

  const loadCompletedPrayers = async () => {
    const data = await getTrackerData()
    if (data.checklist) {
      setCompletedPrayers(data.checklist)
    }
  }

  const togglePrayer = async (prayer) => {
    const newCompleted = {
      ...completedPrayers,
      [prayer.toLowerCase()]: !completedPrayers[prayer.toLowerCase()]
    }
    setCompletedPrayers(newCompleted)

    // Simpan ke tracker
    const trackerData = await getTrackerData()
    trackerData.checklist = newCompleted
    await saveTrackerData(trackerData)
  }

  const findNextPrayer = () => {
    if (!prayerTimes) return

    const now = new Date()
    const prayers = [
      { name: 'Fajr', time: prayerTimes.Fajr },
      { name: 'Sunrise', time: prayerTimes.Sunrise },
      { name: 'Dhuhr', time: prayerTimes.Dhuhr },
      { name: 'Asr', time: prayerTimes.Asr },
      { name: 'Maghrib', time: prayerTimes.Maghrib },
      { name: 'Isha', time: prayerTimes.Isha },
    ]

    const currentTime = now.getHours() * 60 + now.getMinutes()

    for (let prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':').map(Number)
      const prayerTime = hours * 60 + minutes

      if (prayerTime > currentTime) {
        setNextPrayer(prayer)
        return
      }
    }

    // Jika sudah lewat semua, next prayer adalah Fajr besok
    setNextPrayer(prayers[0])
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    )
  }

  const prayerList = [
    { name: 'Fajr', time: prayerTimes?.Fajr },
    { name: 'Sunrise', time: prayerTimes?.Sunrise },
    { name: 'Dhuhr', time: prayerTimes?.Dhuhr },
    { name: 'Asr', time: prayerTimes?.Asr },
    { name: 'Maghrib', time: prayerTimes?.Maghrib },
    { name: 'Isha', time: prayerTimes?.Isha },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('prayer.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Jakarta, Indonesia
          </p>
        </motion.div>

        {nextPrayer && (
          <div className="mb-8">
            <CountdownTimer 
              targetTime={nextPrayer.time} 
              prayerName={nextPrayer.name}
            />
          </div>
        )}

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
                isCompleted={completedPrayers[prayer.name.toLowerCase()] || false}
                onToggle={() => togglePrayer(prayer.name)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}