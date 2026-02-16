import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '../../hooks/useTranslation'

export default function CountdownTimer({ targetTime, prayerName }) {
  const [timeLeft, setTimeLeft] = useState('')
  const { t } = useTranslation()

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const [hours, minutes] = targetTime.split(':').map(Number)
      const target = new Date()
      target.setHours(hours, minutes, 0)

      if (target < now) {
        target.setDate(target.getDate() + 1)
      }

      const diff = target - now
      const hoursLeft = Math.floor(diff / (1000 * 60 * 60))
      const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const secondsLeft = Math.floor((diff % (1000 * 60)) / 1000)

      return `${hoursLeft.toString().padStart(2, '0')}:${minutesLeft
        .toString()
        .padStart(2, '0')}:${secondsLeft.toString().padStart(2, '0')}`
    }

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [targetTime])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-primary-600 to-primary-400 text-white rounded-2xl p-6 text-center"
    >
      <p className="text-lg opacity-90">
        {t('prayer.timeUntil')} {t(`prayer.${prayerName.toLowerCase()}`)}
      </p>
      <p className="text-4xl font-mono font-bold mt-2">{timeLeft}</p>
    </motion.div>
  )
}