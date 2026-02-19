import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '../../hooks/useTranslation';
import { 
  calculateQiblaDirection, 
  getCardinalDirection,
  calculateDistanceToKaaba,
  getDirectionName 
} from '../../utils/qiblaUtils';

export default function QiblaCompass({ userLocation }) {
  const { t, locale } = useTranslation();
  const [qiblaDirection, setQiblaDirection] = useState(0);
  const [deviceOrientation, setDeviceOrientation] = useState(0);
  const [distance, setDistance] = useState(0);
  const [compassAccuracy, setCompassAccuracy] = useState('high');
  const [isCalibrating, setIsCalibrating] = useState(false);
  const compassRef = useRef(null);

  useEffect(() => {
    if (userLocation) {
      const direction = calculateQiblaDirection(
        userLocation.lat, 
        userLocation.lng
      );
      setQiblaDirection(direction);
      
      const dist = calculateDistanceToKaaba(
        userLocation.lat, 
        userLocation.lng
      );
      setDistance(dist);
    }
  }, [userLocation]);

  useEffect(() => {
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation);
      
      // Cek akurasi compass
      if (window.DeviceOrientationEvent.requestPermission) {
        setIsCalibrating(true);
        window.DeviceOrientationEvent.requestPermission()
          .then(response => {
            if (response === 'granted') {
              setCompassAccuracy('high');
            }
            setIsCalibrating(false);
          })
          .catch(() => {
            setCompassAccuracy('low');
            setIsCalibrating(false);
          });
      }
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const handleOrientation = (event) => {
    let alpha = event.alpha; // Arah compass (0-360)
    if (alpha !== null) {
      setDeviceOrientation(alpha);
      setCompassAccuracy(event.absolute ? 'high' : 'medium');
    }
  };

  const relativeDirection = (qiblaDirection - deviceOrientation + 360) % 360;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        🧭 {t('qibla.title')}
      </h2>

      {/* Compass */}
      <div className="relative w-64 h-64 mx-auto mb-6">
        {/* Compass Circle */}
        <div className="absolute inset-0 rounded-full border-4 border-primary-200 dark:border-primary-800">
          <div className="absolute inset-2 rounded-full border-2 border-primary-300 dark:border-primary-700"></div>
        </div>

        {/* North Indicator */}
        <div 
          className="absolute left-1/2 top-0 w-0.5 h-8 bg-red-500 origin-top"
          style={{ transform: `translateX(-50%) rotate(${-deviceOrientation}deg)` }}
        >
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-bold text-red-500">
            N
          </div>
        </div>

        {/* Qibla Indicator */}
        <motion.div
          ref={compassRef}
          animate={{ rotate: relativeDirection }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="absolute left-1/2 top-1/2 w-0.5 h-20 bg-green-500 origin-bottom"
          style={{ transform: 'translateX(-50%) translateY(-100%)' }}
        >
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              {t('qibla.kaaba')}
            </span>
          </div>
        </motion.div>

        {/* Center Point */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary-600 rounded-full"></div>

        {/* Direction Labels */}
        {['N', 'E', 'S', 'W'].map((dir, index) => (
          <div
            key={dir}
            className="absolute text-xs font-bold text-gray-400"
            style={{
              left: `${50 + 45 * Math.sin(index * 90 * Math.PI / 180)}%`,
              top: `${50 - 45 * Math.cos(index * 90 * Math.PI / 180)}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {dir}
          </div>
        ))}
      </div>

      {/* Info Panel */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t('qibla.direction')}
          </p>
          <p className="text-lg font-bold text-primary-600 dark:text-primary-400">
            {qiblaDirection.toFixed(1)}°
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {getDirectionName(qiblaDirection)}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t('qibla.distance')}
          </p>
          <p className="text-lg font-bold text-primary-600 dark:text-primary-400">
            {distance.toLocaleString()} km
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {t('qibla.toKaaba')}
          </p>
        </div>
      </div>

      {/* Compass Accuracy */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">
          {t('qibla.accuracy')}:
        </span>
        <span className={`px-2 py-1 rounded-full text-xs ${
          compassAccuracy === 'high' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
          compassAccuracy === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' :
          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
        }`}>
          {compassAccuracy === 'high' ? t('qibla.high') :
           compassAccuracy === 'medium' ? t('qibla.medium') :
           t('qibla.low')}
        </span>
      </div>

      {isCalibrating && (
        <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-sm text-yellow-700 dark:text-yellow-300">
          {t('qibla.calibrating')}
        </div>
      )}
    </div>
  );
}