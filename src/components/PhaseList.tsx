import { memo } from "react";
import { cn } from "@/lib/utils";
import { PHASES } from "@/lib/constants";

interface PhaseListProps {
  currentPhase: number;
  currentSubPhase: number;
  onPhaseSelect: (phaseIndex: number) => void;
}

const PhaseListComponent = ({
  currentPhase,
  currentSubPhase,
  onPhaseSelect,
}: PhaseListProps) => {
  return (
    <div className="flex-1 space-y-1 md:space-y-2 mb-2 md:mb-3 overflow-y-auto">
      {PHASES.map((phase, index) => {
        const isActive = index === currentPhase;
        const isComplete = index < currentPhase;

        return (
          <button
            key={phase.name}
            onClick={() => onPhaseSelect(index)}
            className={cn(
              "w-full text-left p-2 md:p-3 lg:p-4 rounded-lg transition-all duration-200 border",
              "active:scale-[0.98]",
              isActive && "card-frame glow-active border-primary/50",
              isComplete && "bg-phase-complete/20 border-phase-complete/30",
              !isActive && !isComplete && "bg-secondary/20 border-border/30"
            )}
            aria-current={isActive ? "true" : "false"}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "font-display",
                  "text-sm md:text-base lg:text-lg",
                  isActive && "text-primary text-glow",
                  isComplete && "text-muted-foreground",
                  !isActive && !isComplete && "text-foreground/70"
                )}
              >
                {phase.shortName}
              </span>
              {isActive && (
                <span className="text-[10px] md:text-xs font-display text-primary bg-primary/20 px-1.5 py-0.5 md:px-2 md:py-1 rounded whitespace-nowrap">
                  NOW
                </span>
              )}
            </div>

            {phase.subPhases && isActive && (
              <div className="flex flex-wrap gap-1 md:gap-2 mt-1.5 md:mt-2">
                {phase.subPhases.map((sub, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "text-[10px] md:text-xs px-1.5 py-0.5 md:px-2 md:py-1 rounded",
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
   );
};

export const PhaseList = memo(PhaseListComponent);
