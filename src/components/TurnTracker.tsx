import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import PhaseCard from "./PhaseCard";
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles } from "lucide-react";

interface Phase {
  name: string;
  subPhases?: string[];
}

const PHASES: Phase[] = [
  {
    name: "Beginning Phase",
    subPhases: ["Untap", "Upkeep", "Draw"],
  },
  {
    name: "First Main Phase",
  },
  {
    name: "Combat Phase",
    subPhases: [
      "Beginning of Combat",
      "Declare Attackers",
      "Declare Blockers",
      "Combat Damage",
      "End of Combat",
    ],
  },
  {
    name: "Second Main Phase",
  },
  {
    name: "Ending Phase",
    subPhases: ["End Step", "Cleanup"],
  },
];

const TurnTracker = () => {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [currentSubPhase, setCurrentSubPhase] = useState(0);
  const [turnNumber, setTurnNumber] = useState(1);

  const getCurrentPhaseData = () => PHASES[currentPhase];

  const nextStep = useCallback(() => {
    const phase = getCurrentPhaseData();
    
    if (phase.subPhases && currentSubPhase < phase.subPhases.length - 1) {
      setCurrentSubPhase((prev) => prev + 1);
    } else if (currentPhase < PHASES.length - 1) {
      setCurrentPhase((prev) => prev + 1);
      setCurrentSubPhase(0);
    } else {
      // End of turn, start new turn
      setTurnNumber((prev) => prev + 1);
      setCurrentPhase(0);
      setCurrentSubPhase(0);
    }
  }, [currentPhase, currentSubPhase]);

  const prevStep = useCallback(() => {
    const phase = getCurrentPhaseData();
    
    if (currentSubPhase > 0) {
      setCurrentSubPhase((prev) => prev - 1);
    } else if (currentPhase > 0) {
      const prevPhase = PHASES[currentPhase - 1];
      setCurrentPhase((prev) => prev - 1);
      setCurrentSubPhase(
        prevPhase.subPhases ? prevPhase.subPhases.length - 1 : 0
      );
    }
  }, [currentPhase, currentSubPhase]);

  const reset = () => {
    setCurrentPhase(0);
    setCurrentSubPhase(0);
    setTurnNumber(1);
  };

  const goToPhase = (phaseIndex: number) => {
    setCurrentPhase(phaseIndex);
    setCurrentSubPhase(0);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextStep();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevStep();
      } else if (e.key === "r" || e.key === "R") {
        reset();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextStep, prevStep]);

  const phase = getCurrentPhaseData();
  const currentStepName = phase.subPhases
    ? phase.subPhases[currentSubPhase]
    : phase.name;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl text-foreground tracking-wider">
              Turn Tracker
            </h1>
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <p className="text-muted-foreground font-body text-lg">
            Magic: The Gathering
          </p>
        </header>

        {/* Turn Counter */}
        <div className="card-frame rounded-xl p-6 mb-6 text-center">
          <p className="text-muted-foreground font-body uppercase tracking-widest text-sm mb-1">
            Turn
          </p>
          <p className="font-display text-5xl text-primary text-glow">
            {turnNumber}
          </p>
        </div>

        {/* Current Step Display */}
        <div className="bg-secondary/30 rounded-xl p-6 mb-6 text-center border border-border/50">
          <p className="text-muted-foreground font-body uppercase tracking-widest text-xs mb-2">
            Current Step
          </p>
          <p className="font-display text-2xl md:text-3xl text-foreground animate-fade-in-up">
            {currentStepName}
          </p>
          <p className="text-primary/80 font-body text-sm mt-2">
            {phase.name}
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mb-8">
          <Button
            variant="mtg-outline"
            size="xl"
            className="flex-1"
            onClick={prevStep}
            disabled={currentPhase === 0 && currentSubPhase === 0}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </Button>
          <Button
            variant="mtg"
            size="xl"
            className="flex-1"
            onClick={nextStep}
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Phase List */}
        <div className="space-y-3 mb-8">
          {PHASES.map((phase, index) => (
            <PhaseCard
              key={phase.name}
              name={phase.name}
              subPhases={phase.subPhases}
              isActive={index === currentPhase}
              isComplete={index < currentPhase}
              phaseIndex={index}
              currentSubPhase={index === currentPhase ? currentSubPhase : undefined}
              onClick={() => goToPhase(index)}
            />
          ))}
        </div>

        {/* Reset Button */}
        <Button
          variant="mtg-ghost"
          size="lg"
          className="w-full"
          onClick={reset}
        >
          <RotateCcw className="w-4 h-4" />
          Reset Turn (R)
        </Button>

        {/* Keyboard Hints */}
        <div className="mt-6 text-center">
          <p className="text-muted-foreground text-sm font-body">
            Use <kbd className="px-2 py-1 bg-secondary rounded text-xs mx-1">←</kbd>
            <kbd className="px-2 py-1 bg-secondary rounded text-xs mx-1">→</kbd>
            or <kbd className="px-2 py-1 bg-secondary rounded text-xs mx-1">Space</kbd> to navigate
          </p>
        </div>
      </div>
    </div>
  );
};

export default TurnTracker;
