// Nisab (batas minimal) zakat dalam gram emas
const NISAB_GOLD_GRAMS = 85;

// Persentase zakat
const ZAKAT_PERCENTAGE = 0.025; // 2.5%

// Jenis-jenis harta yang dizakati
export const ZAKAT_TYPES = {
  gold: { en: 'Gold', id: 'Emas', nisab: 85, unit: 'gram' },
  silver: { en: 'Silver', id: 'Perak', nisab: 595, unit: 'gram' },
  cash: { en: 'Cash', id: 'Uang Tunai', nisab: 'gold_equivalent', unit: 'IDR' },
  business: { en: 'Business', id: 'Perdagangan', nisab: 'gold_equivalent', unit: 'IDR' },
  livestock: { en: 'Livestock', id: 'Ternak', nisab: 'specific', unit: 'ekor' },
  agriculture: { en: 'Agriculture', id: 'Pertanian', nisab: 653, unit: 'kg' },
  income: { en: 'Income', id: 'Penghasilan', nisab: 'gold_equivalent', unit: 'IDR' }
};

// Hitung zakat emas/perak
export function calculateZakatPreciousMetals(weight, type = 'gold', goldPricePerGram = 0) {
  const nisab = type === 'gold' ? NISAB_GOLD_GRAMS : 595;
  
  if (weight < nisab) {
    return {
      payable: 0,
      nisab: nisab,
      percentage: 0,
      message: 'Belum mencapai nisab'
    };
  }
  
  const zakat = weight * ZAKAT_PERCENTAGE;
  
  return {
    payable: zakat,
    nisab: nisab,
    percentage: ZAKAT_PERCENTAGE * 100,
    valueInRupiah: goldPricePerGram ? zakat * goldPricePerGram : 0,
    message: 'Wajib zakat'
  };
}

// Hitung zakat uang tunai
export function calculateZakatCash(amount, goldPricePerGram) {
  const nisabValue = NISAB_GOLD_GRAMS * goldPricePerGram;
  
  if (amount < nisabValue) {
    return {
      payable: 0,
      nisab: nisabValue,
      percentage: 0,
      message: 'Belum mencapai nisab'
    };
  }
  
  const zakat = amount * ZAKAT_PERCENTAGE;
  
  return {
    payable: zakat,
    nisab: nisabValue,
    percentage: ZAKAT_PERCENTAGE * 100,
    message: 'Wajib zakat'
  };
}

// Hitung zakat penghasilan
export function calculateZakatIncome(monthlyIncome, annualIncome, goldPricePerGram) {
  const nisabValue = NISAB_GOLD_GRAMS * goldPricePerGram;
  
  // Jika menggunakan annual income
  if (annualIncome) {
    if (annualIncome < nisabValue) {
      return { payable: 0, nisab: nisabValue, message: 'Belum mencapai nisab' };
    }
    return {
      payable: annualIncome * ZAKAT_PERCENTAGE,
      nisab: nisabValue,
      percentage: ZAKAT_PERCENTAGE * 100,
      message: 'Wajib zakat (tahunan)'
    };
  }
  
  // Jika menggunakan monthly income (dikalikan 12)
  const yearlyIncome = monthlyIncome * 12;
  if (yearlyIncome < nisabValue) {
    return { payable: 0, nisab: nisabValue, message: 'Belum mencapai nisab' };
  }
  
  return {
    payable: yearlyIncome * ZAKAT_PERCENTAGE,
    nisab: nisabValue,
    percentage: ZAKAT_PERCENTAGE * 100,
    message: 'Wajib zakat (bulanan)'
  };
}

// Hitung zakat pertanian
export function calculateZakatAgriculture(harvest, irrigation = 'rainfed') {
  const nisab = 653; // 653 kg beras
  const percentage = irrigation === 'rainfed' ? 0.10 : 0.05; // 10% tadah hujan, 5% irigasi
  
  if (harvest < nisab) {
    return {
      payable: 0,
      nisab: nisab,
      percentage: 0,
      message: 'Belum mencapai nisab'
    };
  }
  
  return {
    payable: harvest * percentage,
    nisab: nisab,
    percentage: percentage * 100,
    irrigation: irrigation,
    message: 'Wajib zakat pertanian'
  };
}

// Hitung zakat perdagangan
export function calculateZakatBusiness(assets, liabilities, goldPricePerGram) {
  const netWorth = assets - liabilities;
  const nisabValue = NISAB_GOLD_GRAMS * goldPricePerGram;
  
  if (netWorth < nisabValue) {
    return {
      payable: 0,
      nisab: nisabValue,
      percentage: 0,
      message: 'Belum mencapai nisab'
    };
  }
  
  return {
    payable: netWorth * ZAKAT_PERCENTAGE,
    nisab: nisabValue,
    percentage: ZAKAT_PERCENTAGE * 100,
    message: 'Wajib zakat perdagangan'
  };
}

// Hitung zakat ternak
export function calculateZakatLivestock(type, count) {
  const rules = {
    camel: [
      { min: 5, max: 9, zakat: '1 kambing' },
      { min: 10, max: 14, zakat: '2 kambing' },
      { min: 15, max: 19, zakat: '3 kambing' },
      { min: 20, max: 24, zakat: '4 kambing' },
      { min: 25, max: 35, zakat: '1 unta betina umur 1 tahun' }
    ],
    cow: [
      { min: 30, max: 39, zakat: '1 sapi jantan/betina umur 1 tahun' },
      { min: 40, max: 59, zakat: '1 sapi betina umur 2 tahun' },
      { min: 60, max: 69, zakat: '2 sapi' }
    ],
    goat: [
      { min: 40, max: 120, zakat: '1 kambing' },
      { min: 121, max: 200, zakat: '2 kambing' },
      { min: 201, max: 300, zakat: '3 kambing' }
    ]
  };
  
  const typeRules = rules[type];
  if (!typeRules) return { payable: 0, message: 'Jenis ternak tidak dikenal' };
  
  for (const rule of typeRules) {
    if (count >= rule.min && count <= rule.max) {
      return {
        payable: rule.zakat,
        count: count,
        type: type,
        message: `Wajib zakat: ${rule.zakat}`
      };
    }
  }
  
  if (count > typeRules[typeRules.length - 1].max) {
    return {
      payable: 'Konsultasi dengan ahli',
      count: count,
      type: type,
      message: 'Jumlah besar, perlu perhitungan khusus'
    };
  }
  
  return { payable: 0, message: 'Belum mencapai nisab' };
}

// Dapatkan harga emas terkini (mock)
export async function getCurrentGoldPrice() {
  // Mock data - nanti bisa diganti dengan API sungguhan
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        perGram: 1000000, // Rp 1.000.000 per gram
        perOunce: 31000000,
        lastUpdated: new Date().toISOString()
      });
    }, 500);
  });
}