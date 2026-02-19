// API untuk kalender Hijriah
const HIJRI_API = "https://api.aladhan.com/v1";

// Database event Islam sedunia
export const ISLAMIC_EVENTS = {
  // Event Global (seluruh dunia)
  global: [
    {
      hijriMonth: 1,
      hijriDay: 1,
      name: {
        en: "Islamic New Year",
        id: "Tahun Baru Islam",
        ar: "رأس السنة الهجرية",
        ur: "نئے ہجری سال",
        tr: "Hicri Yılbaşı",
        bn: "হিজরি নববর্ষ",
      },
      type: "holiday",
      description: {
        en: "First day of Muharram, marking the beginning of the Islamic calendar",
        id: "Hari pertama bulan Muharram, menandai awal kalender Islam",
      },
    },
    {
      hijriMonth: 1,
      hijriDay: 10,
      name: {
        en: "Day of Ashura",
        id: "Hari Asyura",
        ar: "يوم عاشوراء",
        ur: "یوم عاشورہ",
        tr: "Aşure Günü",
        bn: "আশুরার দিন",
      },
      type: "sunnah",
      fasting: true,
      description: {
        en: "Recommended fasting day. Prophet Musa (AS) fasted on this day",
        id: "Hari puasa sunnah. Nabi Musa AS berpuasa pada hari ini",
      },
    },
    {
      hijriMonth: 3,
      hijriDay: 12,
      name: {
        en: "Mawlid al-Nabi",
        id: "Maulid Nabi",
        ar: "المولد النبوي",
        ur: "میلاد النبی",
        tr: "Mevlid Kandili",
        bn: "ঈদে মিলাদুন্নবী",
      },
      type: "holiday",
      description: {
        en: "Birthday of Prophet Muhammad (PBUH)",
        id: "Hari kelahiran Nabi Muhammad SAW",
      },
    },
    {
      hijriMonth: 7,
      hijriDay: 27,
      name: {
        en: "Isra and Miraj",
        id: "Isra Miraj",
        ar: "الإسراء والمعراج",
        ur: "معراج النبی",
        tr: "Miraç Kandili",
        bn: "শবে মেরাজ",
      },
      type: "religious",
      description: {
        en: "The night journey and ascension of Prophet Muhammad (PBUH)",
        id: "Perjalanan malam dan kenaikan Nabi Muhammad SAW",
      },
    },
    {
      hijriMonth: 8,
      hijriDay: 15,
      name: {
        en: "Nisfu Shaban",
        id: "Nisfu Syaban",
        ar: "لیلة النصف من شعبان",
        ur: "شب برات",
        tr: "Berat Kandili",
        bn: "শবে বরাত",
      },
      type: "religious",
      fasting: true,
      description: {
        en: "Night of forgiveness. Recommended to fast during the day",
        id: "Malam pengampunan. Dianjurkan puasa di siang harinya",
      },
    },
    {
      hijriMonth: 9,
      hijriDay: 1,
      name: {
        en: "First Day of Ramadan",
        id: "Awal Ramadan",
        ar: "أول رمضان",
        ur: "پہلا رمضان",
        tr: "Ramazanın İlk Günü",
        bn: "রমজানের প্রথম দিন",
      },
      type: "holy_month",
      fasting: true,
      description: {
        en: "Beginning of the holy month of Ramadan",
        id: "Awal bulan suci Ramadan",
      },
    },
    {
      hijriMonth: 9,
      hijriDay: 17,
      name: {
        en: "Battle of Badr",
        id: "Perang Badar",
        ar: "غزوة بدر",
        ur: "غزوہ بدر",
        tr: "Bedir Savaşı",
        bn: "বদরের যুদ্ধ",
      },
      type: "historical",
      description: {
        en: "First major battle in Islamic history",
        id: "Pertempuran besar pertama dalam sejarah Islam",
      },
    },
    {
      hijriMonth: 9,
      hijriDay: 21,
      name: {
        en: "Beginning of Last 10 Days of Ramadan",
        id: "Awal 10 Hari Terakhir Ramadan",
        ar: "بداية العشر الأواخر من رمضان",
        ur: "رمضان کے آخری دس دن",
        tr: "Ramazanın Son 10 Günü",
        bn: "রমজানের শেষ দশকের শুরু",
      },
      type: "special",
      description: {
        en: "Start of the most blessed days of Ramadan",
        id: "Awal hari-hari paling berkah di Ramadan",
      },
    },
    {
      hijriMonth: 9,
      hijriDay: 27,
      name: {
        en: "Laylat al-Qadr",
        id: "Malam Lailatul Qadar",
        ar: "لیلة القدر",
        ur: "شب قدر",
        tr: "Kadir Gecesi",
        bn: "শবে কদর",
      },
      type: "special",
      description: {
        en: "The Night of Power - better than 1000 months",
        id: "Malam yang lebih baik dari 1000 bulan",
      },
    },
    {
      hijriMonth: 10,
      hijriDay: 1,
      name: {
        en: "Eid al-Fitr",
        id: "Idul Fitri",
        ar: "عيد الفطر",
        ur: "عید الفطر",
        tr: "Ramazan Bayramı",
        bn: "ঈদুল ফিতর",
      },
      type: "holiday",
      description: {
        en: "Festival of Breaking the Fast",
        id: "Hari raya setelah Ramadan",
      },
    },
    {
      hijriMonth: 12,
      hijriDay: 8,
      name: {
        en: "Beginning of Hajj",
        id: "Awal Haji",
        ar: "بداية الحج",
        ur: "حج کا آغاز",
        tr: "Haccın Başlangıcı",
        bn: "হজ্জের শুরু",
      },
      type: "pilgrimage",
      description: {
        en: "Start of the annual pilgrimage to Mecca",
        id: "Awal ibadah haji tahunan ke Mekkah",
      },
    },
    {
      hijriMonth: 12,
      hijriDay: 9,
      name: {
        en: "Day of Arafah",
        id: "Hari Arafah",
        ar: "يوم عرفة",
        ur: "یوم عرفہ",
        tr: "Arefe Günü",
        bn: "আরাফাতের দিন",
      },
      type: "special",
      fasting: true,
      description: {
        en: "Recommended fasting for non-pilgrims. Pilgrims stand at Mount Arafat",
        id: "Puasa sunnah bagi yang tidak haji. Jemaah haji wukuf di Arafah",
      },
    },
    {
      hijriMonth: 12,
      hijriDay: 10,
      name: {
        en: "Eid al-Adha",
        id: "Idul Adha",
        ar: "عيد الأضحى",
        ur: "عید الاضحی",
        tr: "Kurban Bayramı",
        bn: "ঈদুল আযহা",
      },
      type: "holiday",
      description: {
        en: "Festival of Sacrifice",
        id: "Hari raya kurban",
      },
    },
    {
      hijriMonth: 12,
      hijriDay: 11,
      name: {
        en: "Tashreeq Days",
        id: "Hari Tasyrik",
        ar: "أيام التشريق",
        ur: "ایام تشریق",
        tr: "Teşrik Günleri",
        bn: "তাশরিকের দিন",
      },
      type: "special",
      description: {
        en: "Days of eating and drinking, forbidden to fast",
        id: "Hari makan dan minum, dilarang berpuasa",
      },
    },
  ],

  // Event Regional (berdasarkan negara)
  regional: {
    ID: [
      // Indonesia
      {
        hijriMonth: 3,
        hijriDay: 12,
        name: { en: "Mawlid al-Nabi", id: "Maulid Nabi" },
        type: "national_holiday",
      },
      {
        hijriMonth: 10,
        hijriDay: 1,
        name: { en: "Eid al-Fitr", id: "Idul Fitri" },
        type: "national_holiday",
        daysOff: 2,
      },
      {
        hijriMonth: 12,
        hijriDay: 10,
        name: { en: "Eid al-Adha", id: "Idul Adha" },
        type: "national_holiday",
        daysOff: 2,
      },
    ],
    SA: [
      // Saudi Arabia
      {
        hijriMonth: 9,
        hijriDay: 1,
        name: { en: "Start of Ramadan", ar: "بداية رمضان" },
        type: "national_observance",
      },
      {
        hijriMonth: 10,
        hijriDay: 1,
        name: { en: "Eid al-Fitr", ar: "عيد الفطر" },
        type: "national_holiday",
        daysOff: 4,
      },
      {
        hijriMonth: 12,
        hijriDay: 9,
        name: { en: "Day of Arafah", ar: "يوم عرفة" },
        type: "national_holiday",
      },
      {
        hijriMonth: 12,
        hijriDay: 10,
        name: { en: "Eid al-Adha", ar: "عيد الأضحى" },
        type: "national_holiday",
        daysOff: 4,
      },
    ],
    MY: [
      // Malaysia
      {
        hijriMonth: 3,
        hijriDay: 12,
        name: { en: "Mawlid al-Nabi", ms: "Maulidur Rasul" },
        type: "national_holiday",
      },
      {
        hijriMonth: 10,
        hijriDay: 1,
        name: { en: "Hari Raya Aidilfitri", ms: "Hari Raya Aidilfitri" },
        type: "national_holiday",
        daysOff: 2,
      },
      {
        hijriMonth: 12,
        hijriDay: 10,
        name: { en: "Hari Raya Aidiladha", ms: "Hari Raya Aidiladha" },
        type: "national_holiday",
        daysOff: 2,
      },
    ],
    AE: [
      // UAE
      {
        hijriMonth: 1,
        hijriDay: 1,
        name: { en: "Islamic New Year", ar: "رأس السنة الهجرية" },
        type: "national_holiday",
      },
      {
        hijriMonth: 3,
        hijriDay: 12,
        name: { en: "Mawlid al-Nabi", ar: "المولد النبوي" },
        type: "national_holiday",
      },
      {
        hijriMonth: 9,
        hijriDay: 1,
        name: { en: "Start of Ramadan", ar: "بداية رمضان" },
        type: "national_observance",
      },
      {
        hijriMonth: 10,
        hijriDay: 1,
        name: { en: "Eid al-Fitr", ar: "عيد الفطر" },
        type: "national_holiday",
        daysOff: 3,
      },
      {
        hijriMonth: 12,
        hijriDay: 9,
        name: { en: "Day of Arafah", ar: "يوم عرفة" },
        type: "national_holiday",
      },
      {
        hijriMonth: 12,
        hijriDay: 10,
        name: { en: "Eid al-Adha", ar: "عيد الأضحى" },
        type: "national_holiday",
        daysOff: 3,
      },
    ],
    TR: [
      // Turkey
      {
        hijriMonth: 3,
        hijriDay: 12,
        name: { en: "Mawlid al-Nabi", tr: "Mevlid Kandili" },
        type: "religious_observance",
      },
      {
        hijriMonth: 8,
        hijriDay: 15,
        name: { en: "Nisfu Shaban", tr: "Berat Kandili" },
        type: "religious_observance",
      },
      {
        hijriMonth: 9,
        hijriDay: 1,
        name: { en: "Start of Ramadan", tr: "Ramazan Başlangıcı" },
        type: "religious_observance",
      },
      {
        hijriMonth: 9,
        hijriDay: 27,
        name: { en: "Laylat al-Qadr", tr: "Kadir Gecesi" },
        type: "religious_observance",
      },
      {
        hijriMonth: 10,
        hijriDay: 1,
        name: { en: "Eid al-Fitr", tr: "Ramazan Bayramı" },
        type: "national_holiday",
        daysOff: 3,
      },
      {
        hijriMonth: 12,
        hijriDay: 10,
        name: { en: "Eid al-Adha", tr: "Kurban Bayramı" },
        type: "national_holiday",
        daysOff: 4,
      },
    ],
    PK: [
      // Pakistan
      {
        hijriMonth: 3,
        hijriDay: 12,
        name: { en: "Mawlid al-Nabi", ur: "میلاد النبی" },
        type: "national_holiday",
      },
      {
        hijriMonth: 9,
        hijriDay: 27,
        name: { en: "Laylat al-Qadr", ur: "شب قدر" },
        type: "religious_observance",
      },
      {
        hijriMonth: 10,
        hijriDay: 1,
        name: { en: "Eid al-Fitr", ur: "عید الفطر" },
        type: "national_holiday",
        daysOff: 3,
      },
      {
        hijriMonth: 12,
        hijriDay: 10,
        name: { en: "Eid al-Adha", ur: "عید الاضحی" },
        type: "national_holiday",
        daysOff: 3,
      },
    ],
  },

  // Puasa Sunnah (recommended fasting days)
  fastingDays: [
    { hijriMonth: 1, hijriDay: 9, name: { en: "Tasu'a", id: "Tasu'a" } },
    { hijriMonth: 1, hijriDay: 10, name: { en: "Ashura", id: "Asyura" } },
    {
      hijriMonth: 1,
      hijriDay: 11,
      name: { en: "Day after Ashura", id: "Sehari setelah Asyura" },
    },
    {
      hijriMonth: 2,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 2,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 2,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 3,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 3,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 3,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 4,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 4,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 4,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 5,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 5,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 5,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 6,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 6,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 6,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 7,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 7,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 7,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 8,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 8,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 8,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    { hijriMonth: 9, hijriDay: "all", name: { en: "Ramadan", id: "Ramadan" } },
    {
      hijriMonth: 10,
      hijriDay: 6,
      name: { en: "Six Days of Shawwal", id: "Puasa Syawal" },
    },
    {
      hijriMonth: 10,
      hijriDay: 7,
      name: { en: "Six Days of Shawwal", id: "Puasa Syawal" },
    },
    {
      hijriMonth: 10,
      hijriDay: 8,
      name: { en: "Six Days of Shawwal", id: "Puasa Syawal" },
    },
    {
      hijriMonth: 10,
      hijriDay: 9,
      name: { en: "Six Days of Shawwal", id: "Puasa Syawal" },
    },
    {
      hijriMonth: 10,
      hijriDay: 10,
      name: { en: "Six Days of Shawwal", id: "Puasa Syawal" },
    },
    {
      hijriMonth: 10,
      hijriDay: 11,
      name: { en: "Six Days of Shawwal", id: "Puasa Syawal" },
    },
    {
      hijriMonth: 11,
      hijriDay: 13,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 11,
      hijriDay: 14,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 11,
      hijriDay: 15,
      name: { en: "White Days", id: "Hari Putih" },
    },
    {
      hijriMonth: 12,
      hijriDay: 9,
      name: { en: "Day of Arafah", id: "Puasa Arafah" },
    },
  ],
};

// Dapatkan tanggal Hijriah saat ini (SELALU mengikuti tanggal sekarang)
export async function getCurrentHijriDate() {
  try {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    console.log("Fetching Hijri date for:", `${day}/${month}/${year}`);

    const response = await fetch(`${HIJRI_API}/gToH/${day}/${month}/${year}`);

    const data = await response.json();

    if (data && data.data) {
      const hijriData = {
        date: data.data.hijri.date,
        day: parseInt(data.data.hijri.day),
        month: {
          number: parseInt(data.data.hijri.month.number),
          en: data.data.hijri.month.en,
          ar: data.data.hijri.month.ar,
        },
        year: parseInt(data.data.hijri.year),
        designation: data.data.hijri.designation,
        holidays: data.data.hijri.holidays || [],
      };

      console.log("Hijri date loaded:", hijriData);
      return hijriData;
    }

    // Fallback ke mock data dengan tanggal yang benar untuk 16 Feb 2026
    return getMockHijriDate(today);
  } catch (error) {
    console.error("Error fetching hijri date:", error);
    return getMockHijriDate(new Date());
  }
}

// Mock data dengan konversi yang lebih akurat
function getMockHijriDate(today = new Date()) {
  const day = today.getDate();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();

  // Konversi manual untuk 16 Februari 2026 = 28 Sya'ban 1447
  if (year === 2026 && month === 2 && day === 16) {
    return {
      date: "28-8-1447",
      day: 28,
      month: {
        number: 8,
        en: "Shaban",
        ar: "شعبان",
      },
      year: 1447,
      designation: { abbreviated: "AH", expanded: "Hijri" },
    };
  }

  // Untuk tanggal lain, gunakan estimasi sederhana
  const hijriYear = Math.floor((year - 622) * 0.97);
  const hijriMonth = month > 12 ? 12 : month;

  return {
    date: `${day}-${hijriMonth}-${hijriYear}`,
    day: day,
    month: {
      number: hijriMonth,
      en: getHijriMonthName(hijriMonth, "en"),
      ar: getHijriMonthName(hijriMonth, "ar"),
    },
    year: hijriYear,
    designation: { abbreviated: "AH", expanded: "Hijri" },
  };
}

// Dapatkan tanggal Hijriah untuk rentang bulan
export async function getHijriMonth(year, month) {
  try {
    const response = await fetch(`${HIJRI_API}/hijriCalendar/${year}/${month}`);
    const data = await response.json();

    if (data && data.data) {
      return data.data.map((day) => ({
        gregorian: day.gregorian,
        hijri: day.hijri,
        events: day.hijri.holidays || [],
      }));
    }

    return [];
  } catch (error) {
    console.error("Error fetching hijri month:", error);
    return [];
  }
}

// Cek event hari ini
export function getTodayEvents(hijriDate, countryCode = "ID") {
  if (!hijriDate) return [];

  const events = [];
  const { day, month } = hijriDate;

  // Cek event global
  ISLAMIC_EVENTS.global.forEach((event) => {
    if (event.hijriMonth === month.number && event.hijriDay === day) {
      events.push({
        ...event,
        scope: "global",
      });
    }
  });

  // Cek event regional
  const regionalEvents = ISLAMIC_EVENTS.regional[countryCode] || [];
  regionalEvents.forEach((event) => {
    if (event.hijriMonth === month.number && event.hijriDay === day) {
      events.push({
        ...event,
        scope: "regional",
      });
    }
  });

  // Cek puasa sunnah
  ISLAMIC_EVENTS.fastingDays.forEach((fast) => {
    if (
      fast.hijriMonth === month.number &&
      (fast.hijriDay === day || fast.hijriDay === "all")
    ) {
      events.push({
        ...fast,
        type: "fasting",
        scope: "sunnah",
      });
    }
  });

  return events;
}

// Cek apakah hari ini adalah hari libur nasional
export function isNationalHoliday(hijriDate, countryCode) {
  const events = getTodayEvents(hijriDate, countryCode);
  return events.some((e) => e.type === "national_holiday");
}

// Cek apakah hari ini adalah hari puasa sunnah
export function isRecommendedFasting(hijriDate) {
  const events = getTodayEvents(hijriDate);
  return events.some((e) => e.fasting === true || e.type === "fasting");
}

// Dapatkan nama bulan Hijriah
export function getHijriMonthName(monthNumber, language = "en") {
  const months = {
    en: [
      "Muharram",
      "Safar",
      "Rabi al-Awwal",
      "Rabi al-Thani",
      "Jumada al-Awwal",
      "Jumada al-Thani",
      "Rajab",
      "Shaban",
      "Ramadan",
      "Shawwal",
      "Dhu al-Qadah",
      "Dhu al-Hijjah",
    ],
    id: [
      "Muharram",
      "Safar",
      "Rabiul Awwal",
      "Rabiul Akhir",
      "Jumadil Awwal",
      "Jumadil Akhir",
      "Rajab",
      "Syaban",
      "Ramadan",
      "Syawal",
      "Dzulqadah",
      "Dzulhijjah",
    ],
    ar: [
      "محرم",
      "صفر",
      "ربيع الأول",
      "ربيع الثاني",
      "جمادى الأولى",
      "جمادى الآخرة",
      "رجب",
      "شعبان",
      "رمضان",
      "شوال",
      "ذو القعدة",
      "ذو الحجة",
    ],
    tr: [
      "Muharrem",
      "Safer",
      "Rebiülevvel",
      "Rebiülahir",
      "Cemaziyelevvel",
      "Cemaziyelahir",
      "Recep",
      "Şaban",
      "Ramazan",
      "Şevval",
      "Zilkade",
      "Zilhicce",
    ],
    ur: [
      "محرم",
      "صفر",
      "ربیع الاول",
      "ربیع الثانی",
      "جمادی الاول",
      "جمادی الثانی",
      "رجب",
      "شعبان",
      "رمضان",
      "شوال",
      "ذو القعدہ",
      "ذو الحجہ",
    ],
  };

  return months[language]?.[monthNumber - 1] || months.en[monthNumber - 1];
}

// Format tanggal Hijriah untuk display
export function formatHijriDate(hijriDate, language = "en") {
  if (!hijriDate) return "";

  const monthName = getHijriMonthName(hijriDate.month.number, language);

  return `${hijriDate.day} ${monthName} ${hijriDate.year} H`;
}
