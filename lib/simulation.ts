/**
 * Simulated Sensor Data Provider for CalmPulse AI Demo Mode
 * 
 * This module provides realistic simulated sensor readings for demonstration purposes.
 * All data is fictional and not clinically validated.
 */

export type Scenario = "calm" | "activity" | "distress";

export interface SensorReading {
  heartRate: number; // BPM
  spo2: number; // Percentage
  accelX: number; // m/s²
  accelY: number; // m/s²
  accelZ: number; // m/s²
  gyroX: number; // °/s
  gyroY: number; // °/s
  gyroZ: number; // °/s
  movementIntensity: number; // 0-100
  activityClassification: string;
  timestamp: Date;
}

export interface SimulationState {
  isRunning: boolean;
  currentScenario: Scenario;
  readings: SensorReading[];
  lastUpdate: Date | null;
}

// Scenario configurations
const SCENARIOS = {
  calm: {
    heartRate: { min: 65, max: 85 },
    spo2: { min: 97, max: 100 },
    accel: { min: -0.5, max: 0.5 },
    gyro: { min: -2, max: 2 },
    movementIntensity: { min: 5, max: 15 },
    classification: "Normal Activity"
  },
  activity: {
    heartRate: { min: 90, max: 120 },
    spo2: { min: 95, max: 99 },
    accel: { min: -2, max: 2 },
    gyro: { min: -10, max: 10 },
    movementIntensity: { min: 30, max: 60 },
    classification: "Increased Activity"
  },
  distress: {
    heartRate: { min: 130, max: 160 },
    spo2: { min: 92, max: 97 },
    accel: { min: -4, max: 4 },
    gyro: { min: -20, max: 20 },
    movementIntensity: { min: 70, max: 100 },
    classification: "Potential Distress Event"
  }
};

// Storage key for simulation state
const SIMULATION_STORAGE_KEY = "calmpulse:simulation";

// Generate a random value within range
function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

// Generate a simulated sensor reading based on scenario
function generateReading(scenario: Scenario): SensorReading {
  const config = SCENARIOS[scenario];
  
  return {
    heartRate: Math.round(randomInRange(config.heartRate.min, config.heartRate.max)),
    spo2: Math.round(randomInRange(config.spo2.min, config.spo2.max)),
    accelX: parseFloat(randomInRange(config.accel.min, config.accel.max).toFixed(2)),
    accelY: parseFloat(randomInRange(config.accel.min, config.accel.max).toFixed(2)),
    accelZ: parseFloat(randomInRange(config.accel.min, config.accel.max).toFixed(2)),
    gyroX: parseFloat(randomInRange(config.gyro.min, config.gyro.max).toFixed(2)),
    gyroY: parseFloat(randomInRange(config.gyro.min, config.gyro.max).toFixed(2)),
    gyroZ: parseFloat(randomInRange(config.gyro.min, config.gyro.max).toFixed(2)),
    movementIntensity: Math.round(randomInRange(config.movementIntensity.min, config.movementIntensity.max)),
    activityClassification: config.classification,
    timestamp: new Date()
  };
}

// Get simulation state from localStorage
export function getSimulationState(): SimulationState {
  if (typeof window === "undefined") {
    return {
      isRunning: false,
      currentScenario: "calm",
      readings: [],
      lastUpdate: null
    };
  }
  
  try {
    const stored = localStorage.getItem(SIMULATION_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        lastUpdate: parsed.lastUpdate ? new Date(parsed.lastUpdate) : null,
        readings: parsed.readings.map((r: any) => ({
          ...r,
          timestamp: new Date(r.timestamp)
        }))
      };
    }
  } catch {
    // Invalid stored data, return default
  }
  
  return {
    isRunning: false,
    currentScenario: "calm",
    readings: [],
    lastUpdate: null
  };
}

// Save simulation state to localStorage
function saveSimulationState(state: SimulationState): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(SIMULATION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage might be full or disabled
  }
}

// Start simulation
export function startSimulation(scenario: Scenario = "calm"): void {
  const state = getSimulationState();
  state.isRunning = true;
  state.currentScenario = scenario;
  saveSimulationState(state);
}

// Stop simulation
export function stopSimulation(): void {
  const state = getSimulationState();
  state.isRunning = false;
  saveSimulationState(state);
}

// Pause simulation
export function pauseSimulation(): void {
  const state = getSimulationState();
  state.isRunning = false;
  saveSimulationState(state);
}

// Resume simulation
export function resumeSimulation(): void {
  const state = getSimulationState();
  state.isRunning = true;
  saveSimulationState(state);
}

// Reset simulation
export function resetSimulation(): void {
  const state: SimulationState = {
    isRunning: false,
    currentScenario: "calm",
    readings: [],
    lastUpdate: null
  };
  saveSimulationState(state);
}

// Clear simulation data
export function clearSimulationData(): void {
  resetSimulation();
  if (typeof window !== "undefined") {
    localStorage.removeItem(SIMULATION_STORAGE_KEY);
  }
}

// Update simulation with new reading
export function updateSimulation(): SensorReading | null {
  const state = getSimulationState();
  
  if (!state.isRunning) {
    return null;
  }
  
  const reading = generateReading(state.currentScenario);
  
  // Add to readings (keep last 100 readings)
  state.readings.push(reading);
  if (state.readings.length > 100) {
    state.readings.shift();
  }
  
  state.lastUpdate = reading.timestamp;
  saveSimulationState(state);
  
  return reading;
}

// Get latest reading
export function getLatestReading(): SensorReading | null {
  const state = getSimulationState();
  if (state.readings.length === 0) {
    return null;
  }
  return state.readings[state.readings.length - 1];
}

// Get historical readings for charts
export function getHistoricalReadings(count: number = 50): SensorReading[] {
  const state = getSimulationState();
  return state.readings.slice(-count);
}

// Change scenario
export function changeScenario(scenario: Scenario): void {
  const state = getSimulationState();
  state.currentScenario = scenario;
  saveSimulationState(state);
}

// Get current scenario
export function getCurrentScenario(): Scenario {
  const state = getSimulationState();
  return state.currentScenario;
}

// Check if simulation is running
export function isSimulationRunning(): boolean {
  const state = getSimulationState();
  return state.isRunning;
}

// Get scenario label
export function getScenarioLabel(scenario: Scenario): string {
  switch (scenario) {
    case "calm":
      return "Calm / Normal";
    case "activity":
      return "Increased Activity";
    case "distress":
      return "Simulated Distress Event";
  }
}

// Get scenario description
export function getScenarioDescription(scenario: Scenario): string {
  switch (scenario) {
    case "calm":
      return "Stable physiological readings, low movement, normal activity classification.";
    case "activity":
      return "Gradually changing heart rate, increased movement intensity, changing sensor readings.";
    case "distress":
      return "Elevated physiological readings, increased or repetitive movement patterns, simulated distress classification.";
  }
}
