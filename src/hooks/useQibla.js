import { useState, useEffect } from 'react';
import { calculateQiblaDirection } from '../utils/qiblaUtils';

export function useQibla(userLocation) {
  const [direction, setDirection] = useState(0);
  const [deviceOrientation, setDeviceOrientation] = useState(0);
  const [accuracy, setAccuracy] = useState('low');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userLocation) {
      const qiblaDir = calculateQiblaDirection(
        userLocation.lat,
        userLocation.lng
      );
      setDirection(qiblaDir);
    }
  }, [userLocation]);

  useEffect(() => {
    if (window.DeviceOrientationEvent) {
      const handleOrientation = (event) => {
        let alpha = event.alpha;
        if (alpha !== null) {
          setDeviceOrientation(alpha);
          setAccuracy(event.absolute ? 'high' : 'medium');
        }
      };

      window.addEventListener('deviceorientation', handleOrientation);

      // Request permission for iOS
      if (DeviceOrientationEvent.requestPermission) {
        DeviceOrientationEvent.requestPermission()
          .then(response => {
            if (response === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation);
            }
          })
          .catch(err => setError(err.message));
      }

      return () => {
        window.removeEventListener('deviceorientation', handleOrientation);
      };
    } else {
      setError('Device orientation not supported');
    }
  }, []);

  const relativeDirection = (direction - deviceOrientation + 360) % 360;

  return {
    qiblaDirection: direction,
    deviceOrientation,
    relativeDirection,
    accuracy,
    error
  };
}