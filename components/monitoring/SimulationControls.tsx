"use client";

import { Play, Pause, RotateCcw, Trash2, AlertTriangle } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Scenario } from "@/lib/simulation";

interface SimulationControlsProps {
  isRunning: boolean;
  currentScenario: Scenario;
  onStart: (scenario: Scenario) => void;
  onStop: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onClear: () => void;
  onChangeScenario: (scenario: Scenario) => void;
  onTriggerDistress: () => void;
  getScenarioLabel: (scenario: Scenario) => string;
  getScenarioDescription: (scenario: Scenario) => string;
}

export default function SimulationControls({
  isRunning,
  currentScenario,
  onStart,
  onStop,
  onPause,
  onResume,
  onReset,
  onClear,
  onChangeScenario,
  onTriggerDistress,
  getScenarioLabel,
  getScenarioDescription
}: SimulationControlsProps) {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-6 w-1 rounded-full bg-teal" />
        <h2 className="text-sm font-bold text-navy">DEMO MODE — SIMULATION CONTROLS</h2>
      </div>
      
      <p className="text-xs text-neutral mb-4">
        Simulated sensor data for demonstration purposes only. Not clinically validated.
      </p>

      {/* Scenario Selection */}
      <div className="mb-4">
        <label className="text-xs font-medium text-navy mb-2 block">Select Scenario</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onChangeScenario("calm")}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScenario === "calm"
                ? "bg-teal text-white"
                : "bg-softcyan text-navy hover:bg-teal/20"
            }`}
          >
            Calm / Normal
          </button>
          <button
            type="button"
            onClick={() => onChangeScenario("activity")}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScenario === "activity"
                ? "bg-blue text-white"
                : "bg-softcyan text-navy hover:bg-blue/20"
            }`}
          >
            Increased Activity
          </button>
          <button
            type="button"
            onClick={() => onChangeScenario("distress")}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScenario === "distress"
                ? "bg-highrisk text-white"
                : "bg-softcyan text-navy hover:bg-highrisk/20"
            }`}
          >
            Simulated Distress
          </button>
        </div>
        <p className="text-xs text-neutral mt-2">{getScenarioDescription(currentScenario)}</p>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap gap-2 mb-4">
        {!isRunning ? (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onStart(currentScenario)}
          >
            <Play size={15} /> Start Simulation
          </Button>
        ) : (
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={onPause}
            >
              <Pause size={15} /> Pause
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={onStop}
            >
              <Pause size={15} /> Stop
            </Button>
          </>
        )}
        
        {isRunning && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onResume}
          >
            <Play size={15} /> Resume
          </Button>
        )}
        
        <Button
          variant="secondary"
          size="sm"
          onClick={onReset}
        >
          <RotateCcw size={15} /> Reset
        </Button>
        
        <Button
          variant="secondary"
          size="sm"
          onClick={onClear}
        >
          <Trash2 size={15} /> Clear Data
        </Button>
      </div>

      {/* Distress Trigger */}
      <div className="pt-4 border-t border-modrisk/30">
        <Button
          variant="danger"
          size="sm"
          onClick={onTriggerDistress}
          className="w-full"
        >
          <AlertTriangle size={15} /> Trigger Simulated Distress Event
        </Button>
        <p className="text-xs text-neutral mt-2">
          Immediately switch to distress scenario and generate elevated readings.
        </p>
      </div>
    </div>
  );
}
