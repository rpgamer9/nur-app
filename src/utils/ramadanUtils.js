// Fungsi untuk mendapatkan awal Ramadan berdasarkan tahun
export function getRamadanStartDate(year) {
  // Data awal Ramadan berdasarkan perhitungan astronomis (contoh)
  // Data ini bisa diupdate setiap tahun atau diambil dari API
  const ramadanDates = {
    2024: { start: '2024-03-11', end: '2024-04-09', days: 30 },
    2025: { start: '2025-03-01', end: '2025-03-30', days: 30 },
    2026: { start: '2026-02-18', end: '2026-03-18', days: 29 }, // Contoh: Ramadan 2026 mulai 18 Feb
    2027: { start: '2027-02-08', end: '2027-03-08', days: 29 },
    2028: { start: '2028-01-28', end: '2028-02-26', days: 30 },
  }
  
  return ramadanDates[year] || { start: null, end: null, days: 30 }
}

// Cek apakah tanggal sekarang dalam bulan Ramadan
export function isCurrentlyRamadan() {
  const today = new Date()
  const year = today.getFullYear()
  const ramadan = getRamadanStartDate(year)
  
  if (!ramadan.start) return false
  
  const startDate = new Date(ramadan.start)
  const endDate = new Date(ramadan.end)
  
  // Set time ke 00:00 untuk perbandingan yang akurat
  startDate.setHours(0, 0, 0, 0)
  endDate.setHours(23, 59, 59, 999)
  today.setHours(0, 0, 0, 0)
  
  return today >= startDate && today <= endDate
}

// Dapatkan hari ke berapa Ramadan (1-30)
export function getCurrentRamadanDay() {
  const today = new Date()
  const year = today.getFullYear()
  const ramadan = getRamadanStartDate(year)
  
  if (!ramadan.start) return 0
  
  const startDate = new Date(ramadan.start)
  startDate.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)
  
  const diffTime = Math.abs(today - startDate)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  // Jika sebelum Ramadan atau setelah Ramadan
  if (today < startDate) return 0
  if (diffDays > ramadan.days) return 0
  
  return diffDays
}

// Dapatkan sisa hari Ramadan
export function getRemainingRamadanDays() {
  const currentDay = getCurrentRamadanDay()
  const year = new Date().getFullYear()
  const ramadan = getRamadanStartDate(year)
  
  if (currentDay === 0) return 0
  return ramadan.days - currentDay
}

// Reset tracker untuk tahun baru
export function shouldResetTracker(lastSavedDate) {
  if (!lastSavedDate) return true
  
  const lastYear = new Date(lastSavedDate).getFullYear()
  const currentYear = new Date().getFullYear()
  
  // Reset jika tahun berbeda
  return lastYear !== currentYear
}

// Format tanggal untuk display
export function formatRamadanDate(date) {
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }
  return date.toLocaleDateString('id-ID', options)
}