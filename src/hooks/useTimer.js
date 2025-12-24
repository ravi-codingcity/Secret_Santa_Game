import { useState, useRef, useCallback } from "react";

/**
 * Custom hook for managing game timer with millisecond accuracy
 * @returns {Object} Timer state and controls
 */
const useTimer = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  /**
   * Start the timer
   */
  const startTimer = useCallback(() => {
    if (isRunning) return;
    
    setIsRunning(true);
    startTimeRef.current = Date.now() - time;
    
    intervalRef.current = setInterval(() => {
      setTime(Date.now() - startTimeRef.current);
    }, 10); // Update every 10ms for smooth display
  }, [isRunning, time]);

  /**
   * Stop the timer
   * @returns {number} Final time in milliseconds
   */
  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
    return time;
  }, [time]);

  /**
   * Reset the timer to zero
   */
  const resetTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTime(0);
    setIsRunning(false);
    startTimeRef.current = null;
  }, []);

  /**
   * Format time to display as seconds.milliseconds
   * @param {number} ms - Time in milliseconds
   * @returns {string} Formatted time string
   */
  const formatTime = useCallback((ms) => {
    const seconds = Math.floor(ms / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${seconds}.${milliseconds.toString().padStart(2, "0")}`;
  }, []);

  return {
    time,
    isRunning,
    startTimer,
    stopTimer,
    resetTimer,
    formatTime,
  };
};

export default useTimer;
