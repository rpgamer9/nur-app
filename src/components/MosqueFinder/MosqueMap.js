import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MagnifyingGlassIcon, StarIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "../../hooks/useTranslation";

// Hanya data masjid, hapus restoran
const MOSQUES = [
  {
    id: 1,
    name: "Istiqlal Mosque",
    address: "Central Jakarta",
    rating: 4.8,
    distance: 2.3,
    image: "https://images.unsplash.com/photo-1542816417-0983a9c9a5b3?w=400",
    facilities: ["Parking", "Wudu Area", "Library", "Women Section"],
  },
  {
    id: 2,
    name: "Al-Azhar Mosque",
    address: "South Jakarta",
    rating: 4.7,
    distance: 5.1,
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=400",
    facilities: ["Parking", "Wudu Area", "Islamic School", "Clinic"],
  },
  {
    id: 3,
    name: "Sunda Kelapa Mosque",
    address: "Central Jakarta",
    rating: 4.6,
    distance: 3.8,
    image: "https://images.unsplash.com/photo-1564769625686-5f7f6b0a7b3b?w=400",
    facilities: ["Parking", "Wudu Area", "Library"],
  },
  {
    id: 4,
    name: "Al-Markaz Al-Islami Mosque",
    address: "South Jakarta",
    rating: 4.5,
    distance: 7.2,
    image: "https://images.unsplash.com/photo-1591604129931-f1efa4b9c7b1?w=400",
    facilities: ["Parking", "Wudu Area", "Auditorium"],
  },
];

export default function MosqueMap() {
  const { t, locale } = useTranslation();
  const [places, setPlaces] = useState(MOSQUES);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPlaces = places.filter(
    (place) =>
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.address.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        🕌 {locale === "id" ? "Masjid" : "Mosques"}
      </h2>

      {/* Search Input */}
      <div className="relative mb-4">
        <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            locale === "id" ? "Cari masjid..." : "Search for mosques..."
          }
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
      </div>

      {/* Places List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredPlaces.map((place) => (
          <motion.div
            key={place.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gray-700 rounded-xl overflow-hidden cursor-pointer shadow-lg"
          >
            {/* Image */}
            <div className="h-32 bg-gray-600 relative">
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/400x200/2d3748/ffffff?text=${encodeURIComponent(place.name)}`;
                }}
              />
              <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
                {place.distance} km
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-white">{place.name}</h3>
                <div className="flex items-center space-x-1 text-yellow-400">
                  <StarIcon className="w-4 h-4 fill-current" />
                  <span className="text-sm text-white">{place.rating}</span>
                </div>
              </div>

              <p className="text-sm text-gray-300 mb-2">{place.address}</p>

              <div className="flex flex-wrap gap-1">
                {place.facilities.map((f) => (
                  <span
                    key={f}
                    className="text-xs bg-gray-600 text-gray-300 px-2 py-0.5 rounded-full"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

        {filteredPlaces.length === 0 && (
          <p className="text-center text-gray-400 py-8">
            {locale === "id"
              ? "Tidak ada masjid ditemukan"
              : "No mosques found"}
          </p>
        )}
      </div>
    </div>
  );
}
