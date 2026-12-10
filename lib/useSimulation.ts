/**
 * React Hook for CalmPulse AI Simulation Mode
 * 
 * Provides auto-updating simulated sensor data with scenario controls.
 */

import { useState, useEffect, useCallback, useRef } from "react";
import type { SensorReading, Scenario } from "./simulation";
import {
  getSimulationState,
  startSimulation,
  stopSimulation,
  pauseSimulation,
  resumeSimulation,
  resetSimulation,
  clearSimulationData,
  updateSimulation,
  getLatestReading,
  getHistoricalReadings,
  changeScenario,
  getCurrentScenario,
  isSimulationRunning,
  getScenarioLabel,
  getScenarioDescription
} from "./simulation";

export function useSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentScenario, setCurrentScenario] = useState<Scenario>("calm");
  const [latestReading, setLatestReading] = useState<SensorReading | null>(null);
  const [historicalReadings, setHistoricalReadings] = useState<SensorReading[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load initial state
  useEffect(() => {
    const state = getSimulationState();
    setIsRunning(state.isRunning);
    setCurrentScenario(state.currentScenario);
    setLatestReading(getLatestReading());
    setHistoricalReadings(getHistoricalReadings(50));
  }, []);

  // Auto-update simulation
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const reading = updateSimulation();
        if (reading) {
          setLatestReading(reading);
          setHistoricalReadings(getHistoricalReadings(50));
        }
      }, 2000); // Update every 2 seconds
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = useCallback((scenario: Scenario = "calm") => {
    startSimulation(scenario);
    setIsRunning(true);
    setCurrentScenario(scenario);
    const reading = updateSimulation();
    if (reading) {
      setLatestReading(reading);
      setHistoricalReadings(getHistoricalReadings(50));
    }
  }, []);

  const handleStop = useCallback(() => {
    stopSimulation();
    setIsRunning(false);
  }, []);

  const handlePause = useCallback(() => {
    pauseSimulation();
    setIsRunning(false);
  }, []);

  const handleResume = useCallback(() => {
    resumeSimulation();
    setIsRunning(true);
  }, []);

  const handleReset = useCallback(() => {
    resetSimulation();
    setIsRunning(false);
    setCurrentScenario("calm");
    setLatestReading(null);
    setHistoricalReadings([]);
  }, []);

  const handleClear = useCallback(() => {
    clearSimulationData();
    setIsRunning(false);
    setCurrentScenario("calm");
    setLatestReading(null);
    setHistoricalReadings([]);
  }, []);

  const handleChangeScenario = useCallback((scenario: Scenario) => {
    changeScenario(scenario);
    setCurrentScenario(scenario);
    if (isRunning) {
      const reading = updateSimulation();
      if (reading) {
        setLatestReading(reading);
        setHistoricalReadings(getHistoricalReadings(50));
      }
    }
  }, [isRunning]);

  const handleTriggerDistress = useCallback(() => {
    handleChangeScenario("distress");
    if (!isRunning) {
      handleStart("distress");
    }
  }, [isRunning, handleStart, handleChangeScenario]);

  return {
    isRunning,
    currentScenario,
    latestReading,
    historicalReadings,
    start: handleStart,
    stop: handleStop,
    pause: handlePause,
    resume: handleResume,
    reset: handleReset,
    clear: handleClear,
    changeScenario: handleChangeScenario,
    triggerDistress: handleTriggerDistress,
    getScenarioLabel,
    getScenarioDescription
  };
}
