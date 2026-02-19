// Koordinat Ka'bah (Mekkah)
const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

// Hitung arah kiblat dari lokasi user
export function calculateQiblaDirection(userLat, userLng) {
  // Formula perhitungan arah kiblat (Great Circle)
  const φ1 = toRadians(userLat);
  const φ2 = toRadians(KAABA_LAT);
  const Δλ = toRadians(KAABA_LNG - userLng);

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) -
            Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  
  let θ = Math.atan2(y, x);
  θ = toDegrees(θ);
  
  // Normalisasi ke 0-360 derajat
  return (θ + 360) % 360;
}

// Dapatkan nama arah mata angin
export function getCardinalDirection(degrees) {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 
                      'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW', 'N'];
  const index = Math.round(degrees / 22.5);
  return directions[index];
}

// Hitung jarak ke Ka'bah (dalam km)
export function calculateDistanceToKaaba(userLat, userLng) {
  const R = 6371; // Radius bumi dalam km
  const φ1 = toRadians(userLat);
  const φ2 = toRadians(KAABA_LAT);
  const Δφ = toRadians(KAABA_LAT - userLat);
  const Δλ = toRadians(KAABA_LNG - userLng);

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  
  return Math.round(R * c);
}

function toRadians(degrees) {
  return degrees * Math.PI / 180;
}

function toDegrees(radians) {
  return radians * 180 / Math.PI;
}

// Dapatkan nama kota terdekat untuk arah kiblat
export function getDirectionName(degrees) {
  if (degrees >= 337.5 || degrees < 22.5) return 'Utara';
  if (degrees >= 22.5 && degrees < 67.5) return 'Timur Laut';
  if (degrees >= 67.5 && degrees < 112.5) return 'Timur';
  if (degrees >= 112.5 && degrees < 157.5) return 'Tenggara';
  if (degrees >= 157.5 && degrees < 202.5) return 'Selatan';
  if (degrees >= 202.5 && degrees < 247.5) return 'Barat Daya';
  if (degrees >= 247.5 && degrees < 292.5) return 'Barat';
  if (degrees >= 292.5 && degrees < 337.5) return 'Barat Laut';
  return 'Utara';
}