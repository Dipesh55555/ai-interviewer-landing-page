import { useState, useRef, useEffect } from "react";

/**
 * Custom hook for managing feature tab auto-switching timer with dynamic intervals
 * Each tab can have its own timer interval, and clicking on a tab restarts the timer
 * @param {Array} featureTabs - Array of feature tab objects with timerInterval property
 */
export const useFeatureTabTimer = (featureTabs) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const timeoutRef = useRef(null);
  const hasStartedTimer = useRef(false); // Track if timer has been started once

  const setTabTimeout = (tabIndex) => {
    const currentTabInterval = featureTabs[tabIndex]?.timerInterval || 10000;

    timeoutRef.current = setTimeout(() => {
      const nextTab = (tabIndex + 1) % featureTabs.length;
      setActiveTab(nextTab);
      // Recursively set timeout for next tab
      setTabTimeout(nextTab);
    }, currentTabInterval);
  };

  // Timer management functions
  const startTimer = () => {
    // Only start timer if it hasn't been started before and timer isn't already running
    if (!hasStartedTimer.current && !timeoutRef.current) {
      hasStartedTimer.current = true;
      setIsTimerRunning(true);
      setTabTimeout(activeTab);
    }
  };

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const restartTimer = (tabIndex) => {
    clearTimer();
    if (hasStartedTimer.current) {
      setTabTimeout(tabIndex);
    }
  };

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, []);

  const handleTabClick = (index) => {
    setActiveTab(index);
    restartTimer(index);
  };

  return {
    activeTab,
    isTimerRunning,
    startTimer,
    handleTabClick,
  };
};
