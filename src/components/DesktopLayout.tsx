import { Phase, PHASES } from "@/lib/constants";
import { DesktopPhaseGrid } from "./DesktopPhaseGrid";
import { LifeCounterPanel } from "./LifeCounterPanel";
import { PhaseDescription } from "./PhaseDescription";
import { NavigationControls } from "./NavigationControls";
import { cn } from "@/lib/utils";

interface DesktopLayoutProps {
  gameState: {
    currentPhaseIndex: number;
    currentSubPhaseIndex: number;
    activePlayer: 1 | 2;
    turns: number;
    player1Name: string;
    player2Name: string;
    player1Life: number;
    player2Life: number;
  };
  phase: Phase;
  currentStepName: string;
  currentDescription: string;
  handlers: {
    onPhaseSelect: (phaseIndex: number) => void;
    onPlayerToggle: () => void;
    onLifeChange: (player: 1 | 2, newLife: number) => void;
    onPrevStep: () => void;
    onNextStep: () => void;
    onPassTurn: () => void;
    onReset: () => void;
  };
}

export const DesktopLayout = ({
  gameState,
  phase,
  currentStepName,
  currentDescription,
  handlers,
}: DesktopLayoutProps) => {
  const {
    currentPhaseIndex,
    currentSubPhaseIndex,
    activePlayer,
    turns,
    player1Name,
    player2Name,
    player1Life,
    player2Life,
  } = gameState;
  const {
    onPhaseSelect,
    onPlayerToggle,
    onLifeChange,
    onPrevStep,
    onNextStep,
    onPassTurn,
    onReset,
  } = handlers;
  return (
    <div className="hidden lg:flex flex-col h-full w-full gap-5 p-2">
      {/* Header Section: Life Counters and Turn Info */}
      <div className="flex items-center gap-6 justify-between bg-gradient-to-r from-secondary/10 to-secondary/5 rounded-xl p-6 border border-border/40 shadow-sm">
        {/* Life Counters Container */}
        <div className="flex gap-6 items-center flex-1">
          <div className="flex gap-4">
            <LifeCounterPanel
              playerName={player1Name}
              playerNumber={1}
              life={player1Life}
              isActive={activePlayer === 1}
              onLifeChange={(newLife) => onLifeChange(1, newLife)}
            />
            <LifeCounterPanel
              playerName={player2Name}
              playerNumber={2}
              life={player2Life}
              isActive={activePlayer === 2}
              onLifeChange={(newLife) => onLifeChange(2, newLife)}
            />
          </div>
          
          {/* Divider */}
          <div className="h-12 w-px bg-border/30" />

          {/* Turn Counter - Enhanced */}
          <button
            onClick={onPlayerToggle}
            className={cn(
              "flex flex-col items-center px-8 py-3 rounded-lg transition-all duration-300",
              "border-2 hover:scale-105 active:scale-95",
              activePlayer === 1
                ? "border-blue-500/50 bg-blue-500/10 hover:border-blue-500/80 hover:bg-blue-500/15 shadow-lg"
                : "border-red-500/50 bg-red-500/10 hover:border-red-500/80 hover:bg-red-500/15 shadow-lg"
            )}
            aria-label="Toggle active player"
            title="Click to switch active player"
          >
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Turn
            </span>
            <div
              className={cn(
                "font-display font-bold leading-none",
                "text-5xl",
                activePlayer === 1 ? "text-blue-400" : "text-red-400"
              )}
            >
               {turns}
             </div>
           </button>
         </div>
       </div>

       {/* Main Content Area: Phase Grid */}
       <div className="flex-1 flex flex-col gap-4 overflow-hidden min-h-0">
         <div className="flex items-center gap-2 mb-1">
           <h2 className="font-display text-lg text-foreground font-semibold">Phases</h2>
           <div className="text-xs text-muted-foreground px-2 py-1 bg-secondary/30 rounded">
             {currentPhaseIndex + 1} of {PHASES.length}
           </div>
         </div>
         
         <div className="flex-1 overflow-y-auto pr-3 overflow-x-hidden">
           <DesktopPhaseGrid
             currentPhase={currentPhaseIndex}
             currentSubPhase={currentSubPhaseIndex}
            onPhaseSelect={onPhaseSelect}
          />
        </div>
      </div>

      {/* Right Sidebar: Current Phase Details */}
      <div className={cn(
        "rounded-xl p-6 border-2 min-h-[180px] flex flex-col gap-4",
        activePlayer === 1
          ? "border-blue-500/30 bg-blue-500/5"
          : "border-red-500/30 bg-red-500/5",
        "shadow-md"
      )}>
        {/* Phase Info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Current Phase
          </p>
          <h3 className={cn(
            "font-display text-2xl font-bold mb-1",
            activePlayer === 1 ? "text-blue-400" : "text-red-400"
          )}>
            {phase.name}
          </h3>
        </div>

        {/* Step Name */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Current Step
          </p>
          <p className="font-display text-3xl font-bold text-foreground leading-tight mb-3">
            {currentStepName}
          </p>
        </div>

        {/* Description */}
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Description
          </p>
          <PhaseDescription
            description={currentDescription}
            activePlayer={activePlayer}
          />
        </div>
      </div>

      {/* Bottom: Controls */}
      <div className="bg-gradient-to-r from-secondary/10 to-secondary/5 rounded-xl p-4 border border-border/40 shadow-sm">
       <NavigationControls
           onPrevStep={onPrevStep}
           onNextStep={onNextStep}
           onPassTurn={onPassTurn}
           onReset={onReset}
           disablePrev={currentPhaseIndex === 0 && currentSubPhaseIndex === 0}
         />
      </div>
    </div>
  );
};
