import axios from 'axios'

// Quran API (Al-Quran Cloud)
const QURAN_API = 'https://api.alquran.cloud/v1'
const QURAN_API_EDITION = 'quran-uthmani'

// Prayer Times API (Aladhan)
const PRAYER_API = 'http://api.aladhan.com/v1'

export async function getSurahs() {
  try {
    const response = await axios.get(`${QURAN_API}/surah`)
    return response.data.data
  } catch (error) {
    console.error('Error fetching surahs:', error)
    return []
  }
}

export async function getSurahById(id) {
  try {
    const response = await axios.get(`${QURAN_API}/surah/${id}/${QURAN_API_EDITION}`)
    return response.data.data
  } catch (error) {
    console.error('Error fetching surah:', error)
    return null
  }
}

export async function getPrayerTimes(city = 'Jakarta', country = 'Indonesia') {
  try {
    const today = new Date()
    const response = await axios.get(`${PRAYER_API}/timingsByCity/${today.getTime() / 1000}`, {
      params: {
        city,
        country,
        method: 20, // KEMENAG RI method
      }
    })
    return response.data.data.timings
  } catch (error) {
    console.error('Error fetching prayer times:', error)
    return null
  }
}

// AI Insight (menggunakan API yang bisa diganti sesuai preferensi)
export async function getAIInsight(verse, context) {
  // Ini adalah mock function, ganti dengan API AI yang Anda pilih
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        text: "This verse teaches us about patience and perseverance in difficult times. In our daily lives, we can apply this by staying calm and trusting in Allah's plan when facing challenges."
      })
    }, 1000)
  })
}