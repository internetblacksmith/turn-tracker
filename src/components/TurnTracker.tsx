import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw, Minus, Plus, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

const useHoldToRepeat = (callback: () => void, initialDelay = 400, repeatInterval = 100) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    callback();
    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(callback, repeatInterval);
    }, initialDelay);
  };

  const stop = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    return () => stop();
  }, []);

  return { onPointerDown: start, onPointerUp: stop, onPointerLeave: stop };
};

interface SubPhase {
  name: string;
  description: string;
}

interface Phase {
  name: string;
  shortName: string;
  description: string;
  subPhases?: SubPhase[];
}

const PHASES: Phase[] = [
  {
    name: "Beginning Phase",
    shortName: "Beginning",
    description: "Prepare for your turn",
    subPhases: [
      { name: "Untap", description: "Untap all your tapped permanents. No spells or abilities." },
      { name: "Upkeep", description: "Triggered abilities that happen 'at the beginning of upkeep' go on the stack." },
      { name: "Draw", description: "Draw a card. (Skip on first turn for the player who goes first.)" },
    ],
  },
  {
    name: "First Main Phase",
    shortName: "Main 1",
    description: "Play lands, cast creatures, sorceries, and other spells.",
  },
  {
    name: "Combat Phase",
    shortName: "Combat",
    description: "Attack with your creatures",
    subPhases: [
      { name: "Begin", description: "Last chance to cast instants or activate abilities before attackers are declared." },
      { name: "Attackers", description: "Declare which creatures attack and who/what they attack." },
      { name: "Blockers", description: "Defending player declares which creatures block attackers." },
      { name: "Damage", description: "Combat damage is dealt simultaneously. First strike damage is dealt first." },
      { name: "End", description: "Last chance to cast spells before combat ends." },
    ],
  },
  {
    name: "Second Main Phase",
    shortName: "Main 2",
    description: "Play lands (if you haven't), cast more spells after combat.",
  },
  {
    name: "Ending Phase",
    shortName: "End",
    description: "Wrap up your turn",
    subPhases: [
      { name: "End Step", description: "'At end of turn' abilities trigger. Last chance to act before cleanup." },
      { name: "Cleanup", description: "Discard to hand size (7). Damage wears off. No spells unless triggered." },
    ],
  },
];

const TurnTracker = () => {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [currentSubPhase, setCurrentSubPhase] = useState(0);
  const [turnNumber, setTurnNumber] = useState(1);
  const [activePlayer, setActivePlayer] = useState(1);
  const [player1Life, setPlayer1Life] = useState(20);
  const [player2Life, setPlayer2Life] = useState(20);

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
      setActivePlayer((prev) => (prev === 1 ? 2 : 1));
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
    setActivePlayer(1);
    setPlayer1Life(20);
    setPlayer2Life(20);
  };

  const goToPhase = (phaseIndex: number) => {
    setCurrentPhase(phaseIndex);
    setCurrentSubPhase(0);
  };

  const togglePlayer = () => {
    setActivePlayer((prev) => (prev === 1 ? 2 : 1));
  };

  const passTurn = () => {
    setTurnNumber((prev) => prev + 1);
    setActivePlayer((prev) => (prev === 1 ? 2 : 1));
    setCurrentPhase(0);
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
  const currentStepName = phase.subPhases ? phase.subPhases[currentSubPhase].name : phase.shortName;
  const currentDescription = phase.subPhases ? phase.subPhases[currentSubPhase].description : phase.description;

  const p1MinusHold = useHoldToRepeat(() => setPlayer1Life(prev => prev - 1));
  const p1PlusHold = useHoldToRepeat(() => setPlayer1Life(prev => prev + 1));
  const p2MinusHold = useHoldToRepeat(() => setPlayer2Life(prev => prev - 1));
  const p2PlusHold = useHoldToRepeat(() => setPlayer2Life(prev => prev + 1));

  return (
    <div className="h-[100dvh] bg-background p-2 flex flex-col overflow-hidden">
      {/* Life Counter Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        {/* Player 1 Life */}
        <div className={cn(
          "flex items-center gap-1 px-2 py-1 rounded-lg border",
          activePlayer === 1 ? "border-blue-500 bg-blue-500/10" : "border-border bg-card/50"
        )}>
          <button
            {...p1MinusHold}
            className="h-7 w-7 flex items-center justify-center text-blue-400 hover:bg-blue-500/20 rounded select-none touch-none"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="text-center min-w-[2.5rem]">
            <div className="text-[10px] text-blue-400 font-medium">P1</div>
            <div className="text-lg font-bold text-blue-400 leading-none">{player1Life}</div>
          </div>
          <button
            {...p1PlusHold}
            className="h-7 w-7 flex items-center justify-center text-blue-400 hover:bg-blue-500/20 rounded select-none touch-none"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Turn Counter */}
        <button
          onClick={togglePlayer}
          className="text-center"
        >
          <span className="text-[10px] text-muted-foreground">Turn</span>
          <div className={cn(
            "text-xl font-bold leading-none",
            activePlayer === 1 ? "text-blue-400" : "text-red-400"
          )}>{turnNumber}</div>
        </button>

        {/* Player 2 Life */}
        <div className={cn(
          "flex items-center gap-1 px-2 py-1 rounded-lg border",
          activePlayer === 2 ? "border-red-500 bg-red-500/10" : "border-border bg-card/50"
        )}>
          <button
            {...p2MinusHold}
            className="h-7 w-7 flex items-center justify-center text-red-400 hover:bg-red-500/20 rounded select-none touch-none"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="text-center min-w-[2.5rem]">
            <div className="text-[10px] text-red-400 font-medium">P2</div>
            <div className="text-lg font-bold text-red-400 leading-none">{player2Life}</div>
          </div>
          <button
            {...p2PlusHold}
            className="h-7 w-7 flex items-center justify-center text-red-400 hover:bg-red-500/20 rounded select-none touch-none"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Current Step Display */}
      <div className="card-frame rounded-lg p-3 mb-2">
        <div className="flex items-center justify-between mb-1">
          <p className="text-muted-foreground text-[10px] uppercase tracking-wider">{phase.name}</p>
          <span className={cn(
            "text-[10px] px-1.5 py-0.5 rounded font-display",
            activePlayer === 1 ? "bg-blue-500/20 text-blue-400" : "bg-red-500/20 text-red-400"
          )}>
            Player {activePlayer}'s Turn
          </span>
        </div>
        <p className="font-display text-xl text-foreground">{currentStepName}</p>
      </div>

      {/* Phase List - Compact */}
      <div className="flex-1 space-y-1 mb-2 overflow-y-auto">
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
                <span
                  className={cn(
                    "font-display text-sm",
                    isActive && "text-primary text-glow",
                    isComplete && "text-muted-foreground",
                    !isActive && !isComplete && "text-foreground/70"
                  )}
                >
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
                      {sub.name}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Phase Description */}
      <div className={cn(
        "p-2 rounded-lg border text-xs mb-2",
        activePlayer === 1 ? "border-blue-500/30 bg-blue-500/5" : "border-red-500/30 bg-red-500/5"
      )}>
        <p className="text-muted-foreground leading-relaxed">{currentDescription}</p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-2">
        <Button
          variant="mtg-outline"
          size="default"
          className="flex-1 h-11"
          onClick={prevStep}
          disabled={currentPhase === 0 && currentSubPhase === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button variant="mtg" size="default" className="flex-[2] h-11 text-base" onClick={nextStep}>
          Next
          <ChevronRight className="w-5 h-5" />
        </Button>
        <Button variant="mtg-outline" size="default" className="h-11 px-3" onClick={passTurn} title="Pass Turn">
          <SkipForward className="w-4 h-4" />
        </Button>
        <Button variant="mtg-ghost" size="default" className="h-11 px-3" onClick={reset}>
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default TurnTracker;
