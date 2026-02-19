import axios from "axios";

// Quran API (Al-Quran Cloud)
const QURAN_API = "https://api.alquran.cloud/v1";

// Prayer Times API (Aladhan)
const PRAYER_API = "https://api.aladhan.com/v1";

// Metode perhitungan untuk berbagai negara
const CALCULATION_METHODS = {
  // ... (isi method yang sudah ada)
};

// Default method untuk negara yang tidak terdaftar
const DEFAULT_METHOD = 2;

// Madhab untuk perhitungan Asr
const MADHAB = {
  SHAFI: 0,
  HANAFI: 1,
};

// ==================== QURAN FUNCTIONS ====================

export async function getSurahs() {
  try {
    const response = await axios.get(`${QURAN_API}/surah`);
    const data = response.data.data;

    // Ubah revelationType dari Meccan/Medinan menjadi Mecca/Medina
    const updatedData = data.map((surah) => ({
      ...surah,
      revelationType:
        surah.revelationType === "Meccan"
          ? "Mecca"
          : surah.revelationType === "Medinan"
            ? "Medina"
            : surah.revelationType,
    }));

    return updatedData;
  } catch (error) {
    console.error("Error fetching surahs:", error);
    return [];
  }
}

export async function getSurahById(id, language = "en") {
  try {
    const translationEdition = language === "id" ? "id.indonesian" : "en.asad";

    const arabicResponse = await axios.get(
      `${QURAN_API}/surah/${id}/quran-uthmani`,
    );
    const translationResponse = await axios.get(
      `${QURAN_API}/surah/${id}/${translationEdition}`,
    );

    const arabicData = arabicResponse.data.data;
    const translationData = translationResponse.data.data;

    // Ubah revelationType
    const revelationType =
      arabicData.revelationType === "Meccan"
        ? "Mecca"
        : arabicData.revelationType === "Medinan"
          ? "Medina"
          : arabicData.revelationType;

    const ayahs = arabicData.ayahs.map((ayah, index) => ({
      number: ayah.number,
      numberInSurah: ayah.numberInSurah,
      text: ayah.text,
      translation:
        translationData.ayahs[index]?.text || "Translation not available",
      juz: ayah.juz,
      page: ayah.page,
    }));

    return {
      ...arabicData,
      revelationType,
      ayahs,
      edition: translationData.edition,
    };
  } catch (error) {
    console.error("Error fetching surah:", error);
    return null;
  }
}

// AI Insight (menggunakan API yang bisa diganti sesuai preferensi)
export async function getAIInsight(verse, context, language = "en") {
  return new Promise((resolve) => {
    setTimeout(() => {
      const insights = {
        en: {
          text: "This verse teaches us about patience and perseverance in difficult times. In our daily lives, we can apply this by staying calm and trusting in Allah's plan when facing challenges.",
        },
        id: {
          text: "Ayat ini mengajarkan kita tentang kesabaran dan ketekunan di masa sulit. Dalam kehidupan sehari-hari, kita bisa menerapkannya dengan tetap tenang dan percaya pada rencana Allah saat menghadapi tantangan.",
        },
      };
      resolve(insights[language] || insights.en);
    }, 1000);
  });
}

// ==================== PRAYER TIMES FUNCTIONS ====================

// Fungsi untuk mendapatkan metode perhitungan berdasarkan negara
export function getCalculationMethod(countryCode) {
  return CALCULATION_METHODS[countryCode] || DEFAULT_METHOD;
}

// Fungsi utama untuk mendapatkan jadwal sholat
export async function getPrayerTimes(
  city,
  country,
  countryCode = null,
  options = {},
) {
  try {
    const today = new Date();
    const timestamp = Math.floor(today.getTime() / 1000);

    const method = countryCode
      ? getCalculationMethod(countryCode)
      : DEFAULT_METHOD;

    const params = {
      city: encodeURIComponent(city),
      country: encodeURIComponent(country),
    };

    if (method) {
      params.method = method;
    }

    if (options.highLatitudeRule) {
      params.latitudeAdjustmentMethod = options.highLatitudeRule;
    }

    const timezoneOffset = -today.getTimezoneOffset() / 60;
    params.timezonestring = `GMT${timezoneOffset >= 0 ? "+" : ""}${timezoneOffset}`;

    console.log("Fetching prayer times for:", {
      city,
      country,
      method,
      timezone: params.timezonestring,
    });

    const response = await axios.get(
      `${PRAYER_API}/timingsByCity/${timestamp}`,
      { params },
    );

    if (response.data && response.data.data) {
      const timings = response.data.data.timings;
      const meta = response.data.data.meta;

      return {
        timings,
        date: response.data.data.date,
        meta: {
          ...meta,
          method: method,
          timezone: response.data.data.meta.timezone,
        },
        method: method,
        location: { city, country, countryCode },
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching prayer times:", error);
    return getMockPrayerTimes(city, country);
  }
}

// Mock data untuk fallback jika API error
function getMockPrayerTimes(city, country) {
  const now = new Date();

  return {
    timings: {
      Fajr: "04:30",
      Sunrise: "05:45",
      Dhuhr: "12:00",
      Asr: "15:15",
      Maghrib: "18:00",
      Isha: "19:15",
      Imsak: "04:15",
    },
    date: {
      readable: now.toLocaleDateString("en-US"),
      hijri: {
        date: "28 Shaban 1447",
        month: { en: "Shaban" },
      },
    },
    meta: {
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      method: { id: 2, name: "ISNA" },
    },
    location: { city, country },
  };
}

// ==================== WORLD CITIES DATABASE ====================

export const WORLD_CITIES = [
  // ... (isi WORLD_CITIES yang sudah ada)
];

// Fungsi untuk mencari kota
export async function searchCities(query) {
  if (!query || query.length < 2) return [];

  const lowercaseQuery = query.toLowerCase();
  return WORLD_CITIES.filter(
    (item) =>
      item.city.toLowerCase().includes(lowercaseQuery) ||
      item.country.toLowerCase().includes(lowercaseQuery),
  ).slice(0, 10);
}

// Informasi metode perhitungan untuk ditampilkan ke user
export const METHOD_INFO = {
  1: {
    name: "University of Islamic Sciences, Karachi",
    regions: ["Pakistan", "India", "Bangladesh", "Afghanistan"],
  },
  2: {
    name: "Islamic Society of North America (ISNA)",
    regions: ["USA", "Canada", "UK", "Europe", "Australia", "Minority Muslims"],
  },
  3: {
    name: "Muslim World League",
    regions: ["Europe", "Far East", "Parts of USA"],
  },
  4: {
    name: "Umm Al-Qura University, Makkah",
    regions: ["Saudi Arabia", "Gulf Countries"],
  },
  5: {
    name: "Egyptian General Authority of Survey",
    regions: ["Egypt", "Sudan", "Parts of Africa"],
  },
  7: {
    name: "Institute of Geophysics, University of Tehran",
    regions: ["Iran", "Shia Communities"],
  },
  8: { name: "Gulf Region", regions: ["Kuwait", "Qatar", "Bahrain", "UAE"] },
  9: { name: "Kuwait", regions: ["Kuwait"] },
  10: { name: "Qatar", regions: ["Qatar"] },
  11: {
    name: "Majlis Ugama Islam Singapura",
    regions: ["Singapore", "Malaysia", "Indonesia"],
  },
  12: {
    name: "Union des Organisations Islamiques de France",
    regions: ["France"],
  },
  13: { name: "Diyanet İşleri Başkanlığı", regions: ["Turkey"] },
  14: {
    name: "Spiritual Administration of Muslims of Russia",
    regions: ["Russia"],
  },
  15: { name: "Moonsighting Committee", regions: ["UK", "Parts of Europe"] },
  20: { name: "Kementerian Agama RI", regions: ["Indonesia"] },
};

// Penjelasan untuk wilayah lintang tinggi
export const HIGH_LATITUDE_EXPLANATION = {
  en: "In high latitude regions with extreme daylight changes, special calculation methods are used for Fajr and Isha times.",
  id: "Di wilayah lintang tinggi dengan perubahan siang yang ekstrem, metode perhitungan khusus digunakan untuk waktu Subuh dan Isya.",
};
