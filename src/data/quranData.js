// Data Al-Quran dengan format asli (contoh untuk Al-Fatihah)
export const QURAN_DATA = {
  1: { // Surah Al-Fatihah
    name: 'Al-Fatihah',
    nameArabic: 'الفاتحة',
    translation: {
      en: 'The Opening',
      id: 'Pembukaan'
    },
    type: 'Meccan',
    ayahs: [
      {
        number: 1,
        text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        latin: 'bismillāhir-raḥmānir-raḥīm',
        translation: {
          en: 'In the name of Allah, the Most Gracious, the Most Merciful',
          id: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang'
        },
        juz: 1,
        page: 1
      },
      {
        number: 2,
        text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        latin: 'al-ḥamdu lillāhi rabbil-‘ālamīn',
        translation: {
          en: 'All praise is due to Allah, Lord of the worlds',
          id: 'Segala puji bagi Allah, Tuhan seluruh alam'
        },
        juz: 1,
        page: 1
      },
      {
        number: 3,
        text: 'الرَّحْمَٰنِ الرَّحِيمِ',
        latin: 'ar-raḥmānir-raḥīm',
        translation: {
          en: 'The Most Gracious, the Most Merciful',
          id: 'Yang Maha Pengasih, Maha Penyayang'
        },
        juz: 1,
        page: 1
      },
      {
        number: 4,
        text: 'مَالِكِ يَوْمِ الدِّينِ',
        latin: 'māliki yaumid-dīn',
        translation: {
          en: 'Master of the Day of Judgment',
          id: 'Pemilik hari pembalasan'
        },
        juz: 1,
        page: 1
      },
      {
        number: 5,
        text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        latin: 'iyyāka na‘budu wa iyyāka nasta‘īn',
        translation: {
          en: 'You alone we worship, and You alone we ask for help',
          id: 'Hanya kepada Engkau kami menyembah dan hanya kepada Engkau kami mohon pertolongan'
        },
        juz: 1,
        page: 1
      },
      {
        number: 6,
        text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
        latin: 'ihdinaṣ-ṣirāṭal-mustaqīm',
        translation: {
          en: 'Guide us to the straight path',
          id: 'Tunjukilah kami jalan yang lurus'
        },
        juz: 1,
        page: 1
      },
      {
        number: 7,
        text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin: 'ṣirāṭallażīna an‘amta ‘alaihim ghairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn',
        translation: {
          en: 'The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray',
          id: '(yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) orang-orang yang sesat'
        },
        juz: 1,
        page: 1
      }
    ]
  },
  
  // Tambahkan surah lainnya di sini
  2: { // Surah Al-Baqarah (contoh)
    name: 'Al-Baqarah',
    nameArabic: 'البقرة',
    translation: {
      en: 'The Cow',
      id: 'Sapi Betina'
    },
    type: 'Medinan',
    ayahs: [
      {
        number: 1,
        text: 'الٓمٓ',
        latin: 'alif lām mīm',
        translation: {
          en: 'Alif, Lam, Meem',
          id: 'Alif Lam Mim'
        },
        juz: 1,
        page: 2
      },
      {
        number: 2,
        text: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ',
        latin: 'żālikal-kitābu lā raiba fīh, hudal lil-muttaqīn',
        translation: {
          en: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah',
          id: 'Kitab (Al-Quran) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa'
        },
        juz: 1,
        page: 2
      }
    ]
  }
};

// Fungsi untuk mendapatkan surah berdasarkan ID
export function getSurahById(id) {
  return QURAN_DATA[id] || null;
}

// Fungsi untuk mendapatkan semua surah
export function getAllSurahs() {
  return Object.keys(QURAN_DATA).map(id => ({
    id: parseInt(id),
    name: QURAN_DATA[id].name,
    nameArabic: QURAN_DATA[id].nameArabic,
    translation: QURAN_DATA[id].translation,
    type: QURAN_DATA[id].type,
    ayahCount: QURAN_DATA[id].ayahs.length
  }));
}