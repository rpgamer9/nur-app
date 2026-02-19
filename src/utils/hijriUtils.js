// API untuk kalender Hijriah
const HIJRI_API = 'http://api.aladhan.com/v1'

// Dapatkan tanggal Hijriah hari ini
export async function getCurrentHijriDate() {
  try {
    const today = new Date()
    const timestamp = Math.floor(today.getTime() / 1000)
    
    const response = await fetch(
      `${HIJRI_API}/gToH/${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`
    )
    
    const data = await response.json()
    
    if (data && data.data) {
      return {
        date: data.data.hijri.date,
        day: data.data.hijri.day,
        month: {
          number: data.data.hijri.month.number,
          en: data.data.hijri.month.en,
          ar: data.data.hijri.month.ar
        },
        year: data.data.hijri.year,
        designation: data.data.hijri.designation,
        holidays: data.data.hijri.holidays || []
      }
    }
    
    return getMockHijriDate()
  } catch (error) {
    console.error('Error fetching hijri date:', error)
    return getMockHijriDate()
  }
}

// Dapatkan tanggal Hijriah untuk tanggal tertentu
export async function getHijriDateForDate(date) {
  try {
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    
    const response = await fetch(`${HIJRI_API}/gToH/${day}/${month}/${year}`)
    const data = await response.json()
    
    if (data && data.data) {
      return {
        date: data.data.hijri.date,
        day: data.data.hijri.day,
        month: {
          number: data.data.hijri.month.number,
          en: data.data.hijri.month.en,
          ar: data.data.hijri.month.ar
        },
        year: data.data.hijri.year,
        designation: data.data.hijri.designation
      }
    }
    
    return null
  } catch (error) {
    console.error('Error fetching hijri date:', error)
    return null
  }
}

// Dapatkan nama bulan Hijriah
export function getHijriMonthName(monthNumber, language = 'en') {
  const months = {
    en: [
      'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
      'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban',
      'Ramadan', 'Shawwal', 'Dhu al-Qadah', 'Dhu al-Hijjah'
    ],
    id: [
      'Muharram', 'Safar', 'Rabiul Awwal', 'Rabiul Akhir',
      'Jumadil Awwal', 'Jumadil Akhir', 'Rajab', 'Syaban',
      'Ramadan', 'Syawal', 'Dzulqadah', 'Dzulhijjah'
    ],
    ar: [
      'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
      'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
      'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
    ]
  }
  
  return months[language]?.[monthNumber - 1] || months.en[monthNumber - 1]
}

// Cek apakah hari ini adalah hari spesial dalam Islam
export function getIslamicSpecialDay(hijriDate) {
  const { day, month } = hijriDate
  
  const specialDays = [
    { day: 1, month: 1, name: { en: 'Islamic New Year', id: 'Tahun Baru Islam' } },
    { day: 10, month: 1, name: { en: 'Day of Ashura', id: 'Hari Asyura' } },
    { day: 12, month: 3, name: { en: 'Mawlid al-Nabi', id: 'Maulid Nabi' } },
    { day: 27, month: 7, name: { en: 'Isra and Miraj', id: 'Isra Miraj' } },
    { day: 15, month: 8, name: { en: 'Nisfu Shaban', id: 'Nisfu Syaban' } },
    { day: 1, month: 9, name: { en: 'First Day of Ramadan', id: 'Awal Ramadan' } },
    { day: 27, month: 9, name: { en: 'Nuzul Al-Quran', id: 'Nuzulul Quran' } },
    { day: 1, month: 10, name: { en: 'Eid al-Fitr', id: 'Idul Fitri' } },
    { day: 9, month: 12, name: { en: 'Day of Arafah', id: 'Hari Arafah' } },
    { day: 10, month: 12, name: { en: 'Eid al-Adha', id: 'Idul Adha' } }
  ]
  
  return specialDays.find(d => d.day === day && d.month === month)
}

// Mock data untuk fallback
function getMockHijriDate() {
  const today = new Date()
  return {
    date: `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`,
    day: today.getDate().toString(),
    month: {
      number: 9,
      en: 'Ramadan',
      ar: 'رمضان'
    },
    year: '1446',
    designation: { abbreviated: 'AH', expanded: 'Hijri' }
  }
}

// Format tanggal Hijriah untuk display
export function formatHijriDate(hijriDate, language = 'en') {
  if (!hijriDate) return ''
  
  const monthName = getHijriMonthName(parseInt(hijriDate.month.number), language)
  
  return `${hijriDate.day} ${monthName} ${hijriDate.year} H`
}