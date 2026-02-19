import { useState, useEffect } from 'react'
import { getCurrentHijriDate, getTodayEvents, formatHijriDate } from '../utils/calendarUtils'

export function useHijriDate(countryCode = 'ID') {
  const [hijriDate, setHijriDate] = useState(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadHijriDate()
    
    // Refresh setiap jam (untuk jaga-jaga jika lewat tengah malam)
    const interval = setInterval(loadHijriDate, 3600000)
    
    return () => clearInterval(interval)
  }, [])

  const loadHijriDate = async () => {
    try {
      setLoading(true)
      const hijri = await getCurrentHijriDate()
      setHijriDate(hijri)
      
      const todayEvents = getTodayEvents(hijri, countryCode)
      setEvents(todayEvents)
      
      setError(null)
    } catch (err) {
      console.error('Error loading hijri date:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const formattedDate = hijriDate ? formatHijriDate(hijriDate) : ''
  const isRamadan = hijriDate?.month.number === 9
  const isFastingDay = events.some(e => e.fasting === true || e.type === 'fasting')
  const isHoliday = events.some(e => e.type === 'national_holiday' || e.type === 'holiday')

  return {
    hijriDate,
    events,
    loading,
    error,
    formattedDate,
    isRamadan,
    isFastingDay,
    isHoliday,
    refresh: loadHijriDate
  }
}