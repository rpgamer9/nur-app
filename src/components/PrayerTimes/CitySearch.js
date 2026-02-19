import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MagnifyingGlassIcon, 
  MapPinIcon, 
  GlobeAltIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline'
import { useTranslation } from '../../hooks/useTranslation'
import { searchCities, WORLD_CITIES } from '../../utils/api'
import { getCurrentLocation } from '../../utils/locationUtils'
import toast from 'react-hot-toast'

export default function CitySearch({ onSelectCity, initialCity = 'Jakarta', initialCountry = 'Indonesia' }) {
  const { t, locale } = useTranslation()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState({
    city: initialCity,
    country: initialCountry,
    countryCode: 'ID'
  })
  const [locationDetected, setLocationDetected] = useState(false)
  
  const searchRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.length >= 2) {
        performSearch()
      } else {
        setResults([])
      }
    }, 300)

    return () => clearTimeout(delayDebounce)
  }, [query])

  // Cek localStorage untuk lokasi tersimpan
  useEffect(() => {
    const savedLocation = localStorage.getItem('nur-location')
    if (savedLocation) {
      const loc = JSON.parse(savedLocation)
      setSelectedLocation(loc)
      onSelectCity(loc)
      setLocationDetected(true)
    } else {
      // Coba deteksi otomatis saat pertama kali buka
      handleUseCurrentLocation(true)
    }
  }, [])

  const performSearch = async () => {
    setLoading(true)
    const cities = await searchCities(query)
    setResults(cities)
    setLoading(false)
    setShowResults(true)
  }

  const handleSelectCity = (city, country, countryCode) => {
    const newLocation = { city, country, countryCode }
    setSelectedLocation(newLocation)
    setQuery('')
    setShowResults(false)
    onSelectCity(newLocation)
    
    // Simpan ke localStorage
    localStorage.setItem('nur-location', JSON.stringify(newLocation))
    setLocationDetected(true)
    
    toast.success(
      <div className="flex items-center space-x-2">
        <CheckCircleIcon className="w-5 h-5 text-green-500" />
        <span>{t('prayer.locationUpdated')}: {city}, {country}</span>
      </div>
    )
  }

  const handleUseCurrentLocation = async (silent = false) => {
    setLocationLoading(true)
    
    try {
      const location = await getCurrentLocation()
      
      if (location.success) {
        const newLocation = {
          city: location.city,
          country: location.country,
          countryCode: location.countryCode,
          lat: location.lat,
          lng: location.lng
        }
        
        setSelectedLocation(newLocation)
        onSelectCity(newLocation)
        
        // Simpan ke localStorage
        localStorage.setItem('nur-location', JSON.stringify(newLocation))
        setLocationDetected(true)
        
        if (!silent) {
          toast.success(
            <div className="flex items-center space-x-2">
              <MapPinIcon className="w-5 h-5 text-green-500" />
              <span>{t('prayer.locationDetected')}: {location.city}, {location.country}</span>
            </div>
          )
        }
      }
    } catch (error) {
      console.error('Location error:', error)
      
      if (!silent) {
        toast.error(
          <div className="flex items-center space-x-2">
            <MapPinIcon className="w-5 h-5 text-red-500" />
            <span>{t('prayer.locationError')}</span>
          </div>
        )
      }
      
      // Fallback ke Jakarta
      handleSelectCity('Jakarta', 'Indonesia', 'ID')
    } finally {
      setLocationLoading(false)
    }
  }

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative flex space-x-2">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setShowResults(true)}
            placeholder={t('prayer.searchCity')}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
          />
        </div>
        
        <button
          onClick={() => handleUseCurrentLocation()}
          disabled={locationLoading}
          className={`px-4 py-3 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors flex items-center space-x-2 ${
            locationLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          title={t('prayer.useCurrentLocation')}
        >
          {locationLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <MapPinIcon className="w-5 h-5" />
          )}
          <span className="hidden sm:inline">{t('prayer.detect')}</span>
        </button>
      </div>

      {/* Selected Location Display */}
      {selectedLocation && (
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-400 flex items-center">
          <GlobeAltIcon className="w-4 h-4 mr-1" />
          <span>
            {t('prayer.currentLocation')}: <span className="font-medium">{selectedLocation.city}, {selectedLocation.country}</span>
          </span>
          {locationDetected && (
            <span className="ml-2 text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full">
              {t('prayer.autoDetected')}
            </span>
          )}
        </div>
      )}

      {/* Search Results */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto"
          >
            {loading ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                <div className="loading-spinner w-6 h-6 mx-auto mb-2" />
                {t('common.loading')}
              </div>
            ) : results.length > 0 ? (
              results.map((item, index) => (
                <motion.div
                  key={`${item.city}-${item.country}-${index}`}
                  whileHover={{ backgroundColor: 'rgba(2, 132, 199, 0.1)' }}
                  onClick={() => handleSelectCity(item.city, item.country, item.countryCode)}
                  className="p-3 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-0"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    {item.city}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {item.country}
                  </div>
                </motion.div>
              ))
            ) : query.length >= 2 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                {t('common.noResults')}
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}