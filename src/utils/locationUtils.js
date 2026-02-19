// Fungsi untuk mendapatkan lokasi user
export async function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          // Dapatkan nama kota dan negara dari koordinat (reverse geocoding)
          const location = await reverseGeocode(
            position.coords.latitude,
            position.coords.longitude,
          );
          resolve({
            ...location,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            success: true,
          });
        } catch (error) {
          // Fallback jika reverse geocoding gagal
          resolve({
            city: "Unknown",
            country: "Unknown",
            countryCode: "US",
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            success: true,
          });
        }
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  });
}

// Reverse geocoding menggunakan OpenStreetMap Nominatim API
async function reverseGeocode(lat, lng) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`,
      {
        headers: {
          "User-Agent": "NurApp/1.0",
        },
      },
    );

    const data = await response.json();
    const address = data.address || {};

    // Mapping country ke country code
    const countryCode = getCountryCode(address.country);

    return {
      city:
        address.city ||
        address.town ||
        address.village ||
        address.county ||
        "Unknown",
      country: address.country || "Unknown",
      countryCode: countryCode,
      fullAddress: data.display_name,
    };
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    return {
      city: "Unknown",
      country: "Unknown",
      countryCode: "US",
    };
  }
}

// Mapping country ke country code
function getCountryCode(country) {
  const countryMap = {
    Indonesia: "ID",
    Malaysia: "MY",
    Singapore: "SG",
    Brunei: "BN",
    Philippines: "PH",
    Thailand: "TH",
    Vietnam: "VN",
    Myanmar: "MM",
    Cambodia: "KH",
    Laos: "LA",
    "United States": "US",
    USA: "US",
    "United Kingdom": "GB",
    UK: "GB",
    "Saudi Arabia": "SA",
    UAE: "AE",
    "United Arab Emirates": "AE",
    Qatar: "QA",
    Kuwait: "KW",
    Bahrain: "BH",
    Oman: "OM",
    Yemen: "YE",
    Jordan: "JO",
    Egypt: "EG",
    Turkey: "TR",
    Türkiye: "TR",
    Australia: "AU",
    Canada: "CA",
    France: "FR",
    Germany: "DE",
    Netherlands: "NL",
    Belgium: "BE",
    Spain: "ES",
    Italy: "IT",
    Japan: "JP",
    Korea: "KR",
    "South Korea": "KR",
    China: "CN",
    India: "IN",
    Pakistan: "PK",
    Bangladesh: "BD",
    "South Africa": "ZA",
    Nigeria: "NG",
    Brazil: "BR",
    Argentina: "AR",
    Russia: "RU",
  };

  return countryMap[country] || "US";
}

// Dapatkan koordinat dari nama kota (forward geocoding)
export async function getCoordinates(city, country) {
  try {
    const query = encodeURIComponent(`${city}, ${country}`);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=1`,
      {
        headers: {
          "User-Agent": "NurApp/1.0",
        },
      },
    );

    const data = await response.json();

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        success: true,
      };
    }

    return { success: false };
  } catch (error) {
    console.error("Forward geocoding error:", error);
    return { success: false };
  }
}

// Hitung jarak antara dua koordinat (Haversine formula)
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius bumi dalam km
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10;
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

// Cek apakah user berada di masjid (mock)
export function isNearMosque(lat, lng) {
  // Mock data masjid terkenal
  const famousMosques = [
    { name: "Masjid Istiqlal", lat: -6.1701, lng: 106.8308 },
    { name: "Masjid Al-Azhar", lat: -6.2305, lng: 106.7977 },
    { name: "Masjid Sunda Kelapa", lat: -6.2186, lng: 106.8297 },
  ];

  for (const mosque of famousMosques) {
    const distance = calculateDistance(lat, lng, mosque.lat, mosque.lng);
    if (distance < 1) {
      // Kurang dari 1 km
      return { near: true, mosque: mosque.name, distance };
    }
  }

  return { near: false };
}
