import { useEffect, useRef } from 'react';

/**
 * usePolling — Custom hook to poll a function at a regular interval
 * @param {Function} callback - Async function to call on each poll
 * @param {number} interval - Polling interval in milliseconds (default: 5000)
 * @param {boolean} enabled - Whether polling is active (default: true)
 */
const usePolling = (callback, interval = 5000, enabled = true) => {
  const callbackRef = useRef(callback);

  // Always keep the ref updated with the latest callback
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

    const poll = async () => {
      try {
        await callbackRef.current();
      } catch (error) {
        // Silently handle polling errors to avoid spamming the user
        console.warn('Polling error:', error.message);
      }
    };

    const timerId = setInterval(poll, interval);

    return () => clearInterval(timerId);
  }, [interval, enabled]);
};

export default usePolling;
