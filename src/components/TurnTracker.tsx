import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface Phase {
  name: string;
  shortName: string;
  subPhases?: string[];
}

const PHASES: Phase[] = [
  { name: "Beginning Phase", shortName: "Beginning", subPhases: ["Untap", "Upkeep", "Draw"] },
  { name: "First Main Phase", shortName: "Main 1" },
  { name: "Combat Phase", shortName: "Combat", subPhases: ["Begin", "Attackers", "Blockers", "Damage", "End"] },
  { name: "Second Main Phase", shortName: "Main 2" },
  { name: "Ending Phase", shortName: "End", subPhases: ["End Step", "Cleanup"] },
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
      setTurnNumber((prev) => prev + 1);
      setCurrentPhase(0);
      setCurrentSubPhase(0);
    }
  }, [currentPhase, currentSubPhase]);

  const prevStep = useCallback(() => {
    if (currentSubPhase > 0) {
      setCurrentSubPhase((prev) => prev - 1);
    } else if (currentPhase > 0) {
      const prevPhase = PHASES[currentPhase - 1];
      setCurrentPhase((prev) => prev - 1);
      setCurrentSubPhase(prevPhase.subPhases ? prevPhase.subPhases.length - 1 : 0);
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
  const currentStepName = phase.subPhases ? phase.subPhases[currentSubPhase] : phase.shortName;

  return (
    <div className="h-[100dvh] bg-background p-3 flex flex-col overflow-hidden">
      {/* Header + Turn */}
      <div className="flex items-center justify-between mb-3">
        <h1 className="font-display text-lg text-foreground tracking-wide">MTG Turn Tracker</h1>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-xs uppercase">Turn</span>
          <span className="font-display text-2xl text-primary text-glow">{turnNumber}</span>
        </div>
      </div>

      {/* Current Step Display */}
      <div className="card-frame rounded-lg p-4 mb-3 text-center">
        <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">{phase.name}</p>
        <p className="font-display text-2xl text-foreground animate-fade-in-up">{currentStepName}</p>
      </div>

      {/* Phase List - Compact */}
      <div className="flex-1 space-y-1.5 mb-3 overflow-hidden">
        {PHASES.map((p, index) => {
          const isActive = index === currentPhase;
          const isComplete = index < currentPhase;
          
          return (
            <button
              key={p.name}
              onClick={() => goToPhase(index)}
              className={cn(
                "w-full text-left p-2 rounded-lg transition-all duration-200 border",
                "active:scale-[0.98]",
                isActive && "card-frame glow-active border-primary/50",
                isComplete && "bg-phase-complete/20 border-phase-complete/30",
                !isActive && !isComplete && "bg-secondary/20 border-border/30"
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn(
                  "font-display text-sm",
                  isActive && "text-primary text-glow",
                  isComplete && "text-muted-foreground",
                  !isActive && !isComplete && "text-foreground/70"
                )}>
                  {p.shortName}
                </span>
                {isActive && (
                  <span className="text-[10px] font-display text-primary bg-primary/20 px-1.5 py-0.5 rounded">
                    NOW
                  </span>
                )}
              </div>
              
              {p.subPhases && isActive && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {p.subPhases.map((sub, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded",
                        currentSubPhase === idx
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary/50 text-foreground/60"
                      )}
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-2">
        <Button
          variant="mtg-outline"
          size="default"
          className="flex-1 h-12"
          onClick={prevStep}
          disabled={currentPhase === 0 && currentSubPhase === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          variant="mtg"
          size="default"
          className="flex-[2] h-12 text-base"
          onClick={nextStep}
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </Button>
        <Button
          variant="mtg-ghost"
          size="default"
          className="h-12 px-3"
          onClick={reset}
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default TurnTracker;
