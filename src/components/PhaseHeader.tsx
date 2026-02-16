import { memo } from "react";
import { cn } from "@/lib/utils";
import { Phase } from "@/lib/constants";

interface PhaseHeaderProps {
  phase: Phase;
  stepName: string;
  activePlayer: 1 | 2;
  turnNumber: number;
  onPlayerToggle: () => void;
}

const PhaseHeaderComponent = ({
  phase,
  stepName,
  activePlayer,
  turnNumber,
  onPlayerToggle,
}: PhaseHeaderProps) => {
  return (
    <>
      {/* Phase Header */}
      <div className="card-frame rounded-lg p-3 md:p-4 lg:p-5 mb-2 md:mb-3 flex-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1 md:mb-2 gap-1">
          <p className="text-muted-foreground text-[10px] md:text-xs uppercase tracking-wider">
            {phase.name}
          </p>
          <span
            className={cn(
              "rounded font-display whitespace-nowrap",
              "text-[10px] md:text-xs px-1.5 py-0.5 md:px-2 md:py-1",
              activePlayer === 1
                ? "bg-blue-500/20 text-blue-400"
                : "bg-red-500/20 text-red-400"
            )}
          >
            Player {activePlayer}'s Turn
          </span>
        </div>
        <p className="font-display text-xl md:text-2xl lg:text-3xl text-foreground truncate">
          {stepName}
        </p>
      </div>

      {/* Turn Counter */}
      <div className="text-center mb-2 md:mb-3">
        <button
          onClick={onPlayerToggle}
          className="inline-block hover:opacity-80 transition-opacity"
          aria-label="Toggle active player"
        >
          <span className="text-[10px] md:text-xs text-muted-foreground">Turn</span>
          <div
            className={cn(
              "font-bold leading-none",
              "text-2xl md:text-3xl lg:text-4xl",
              activePlayer === 1 ? "text-blue-400" : "text-red-400"
            )}
          >
            {turnNumber}
          </div>
        </button>
      </div>
     </>
   );
};

export const PhaseHeader = memo(PhaseHeaderComponent);
