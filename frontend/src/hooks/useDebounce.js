import { useState, useEffect } from 'react';

/**
 * useDebounce — Debounces a value for the specified delay
 * @param {*} value - The value to debounce
 * @param {number} delay - Delay in milliseconds (default: 400)
 * @returns {*} The debounced value
 */
const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
