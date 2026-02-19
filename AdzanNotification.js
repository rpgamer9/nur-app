import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AdzanNotification() {
  const [showNotification, setShowNotification] = useState(false)
  const [currentPrayer, setCurrentPrayer] = useState(null)

  useEffect(() => {
    // Check prayer times every minute
    const interval = setInterval(checkPrayerTime, 60000)
    return () => clearInterval(interval)
  }, [])

  const checkPrayerTime = () => {
    const now = new Date()
    const hours = now.getHours()
    const minutes = now.getMinutes()
    const currentTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

    // Dapatkan jadwal dari localStorage
    const prayerTimes = JSON.parse(localStorage.getItem('prayerTimes') || '{}')
    
    for (const [prayer, time] of Object.entries(prayerTimes)) {
      if (time === currentTime) {
        showAdzanNotification(prayer)
        break
      }
    }
  }

  const showAdzanNotification = (prayer) => {
    setCurrentPrayer(prayer)
    setShowNotification(true)

    // Play adzan audio
    playAdzanAudio()

    // Show system notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Waktu Sholat ${prayer}`, {
        body: `Telah masuk waktu sholat ${prayer}. Mari kita tunaikan sholat.`,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-72x72.png',
        vibrate: [200, 100, 200, 100, 200],
        requireInteraction: true,
        actions: [
          { action: 'open', title: 'Buka Aplikasi' },
          { action: 'snooze', title: 'Tunda 5 menit' }
        ]
      })
    }

    // Auto hide after 10 seconds
    setTimeout(() => {
      setShowNotification(false)
    }, 10000)
  }

  const playAdzanAudio = () => {
    const audio = new Audio('/audio/adzan.mp3')
    audio.volume = 0.7
    audio.play().catch(e => console.log('Audio play failed:', e))
  }

  const snooze = () => {
    setShowNotification(false)
    // Set timer for 5 minutes later
    setTimeout(() => {
      showAdzanNotification(currentPrayer)
    }, 300000)
  }

  return (
    <AnimatePresence>
      {showNotification && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-96"
        >
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🕌
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-lg">Waktu Sholat {currentPrayer}</h3>
                <p className="text-sm opacity-90 mt-1">
                  Telah masuk waktu sholat {currentPrayer}. Segera tunaikan sholat.
                </p>
                
                <div className="flex space-x-2 mt-4">
                  <button
                    onClick={() => window.location.href = '/prayer'}
                    className="flex-1 bg-white text-primary-600 py-2 rounded-lg font-medium hover:bg-opacity-90"
                  >
                    Buka
                  </button>
                  <button
                    onClick={snooze}
                    className="flex-1 bg-white/20 text-white py-2 rounded-lg font-medium hover:bg-white/30"
                  >
                    Tunda
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowNotification(false)}
                className="text-white/80 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}