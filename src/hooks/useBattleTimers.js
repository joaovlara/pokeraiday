import { useRef, useCallback, useEffect } from "react";

export function useBattleTimers() {
  const timersRef = useRef({});

  const clearTimer = useCallback((key) => {
    if (timersRef.current[key]) {
      clearTimeout(timersRef.current[key]);
      delete timersRef.current[key];
    }
  }, []);

  const clearAllTimers = useCallback(() => {
    Object.keys(timersRef.current).forEach(clearTimer);
  }, [clearTimer]);

  const scheduleTimer = useCallback(
    (key, callback, delay) => {
      clearTimer(key);
      timersRef.current[key] = setTimeout(() => {
        delete timersRef.current[key];
        callback();
      }, delay);
    },
    [clearTimer],
  );

  useEffect(() => clearAllTimers, [clearAllTimers]);

  return { scheduleTimer, clearTimer, clearAllTimers };
}
