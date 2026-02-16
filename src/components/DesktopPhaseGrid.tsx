import { memo } from "react";
import { cn } from "@/lib/utils";
import { PHASES } from "@/lib/constants";

interface DesktopPhaseGridProps {
  currentPhase: number;
  currentSubPhase: number;
  onPhaseSelect: (phaseIndex: number) => void;
}

const DesktopPhaseGridComponent = ({
  currentPhase,
  currentSubPhase,
  onPhaseSelect,
}: DesktopPhaseGridProps) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 w-full h-full">
      {PHASES.map((phase, index) => {
        const isActive = index === currentPhase;
        const isComplete = index < currentPhase;

        return (
          <button
            key={phase.name}
            onClick={() => onPhaseSelect(index)}
            className={cn(
              "flex flex-col items-center justify-center p-6 lg:p-8 rounded-xl transition-all duration-300 border-2 aspect-square",
              "relative overflow-visible group",
              "hover:scale-110 active:scale-95",
              isActive &&
                "border-primary bg-primary/5 shadow-lg shadow-primary/40",
              isComplete &&
                "border-green-500/40 bg-green-500/10 hover:border-green-500/60 hover:bg-green-500/15",
              !isActive &&
                !isComplete &&
                "border-border/60 bg-secondary/10 hover:border-primary/40 hover:bg-secondary/20 hover:shadow-md"
            )}
            aria-current={isActive ? "true" : "false"}
            title={phase.name}
          >
            {/* Background gradient effect for active phase */}
            {isActive && (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50 group-hover:opacity-75 transition-opacity" />
            )}

            {/* Content wrapper */}
            <div className="relative z-10 flex flex-col items-center justify-between w-full h-full gap-1">
              {/* Main Phase Name */}
              <p
                className={cn(
                  "font-display font-bold text-center leading-tight flex-1 flex items-center",
                  "text-xl lg:text-3xl",
                  isActive && "text-primary text-glow drop-shadow-lg",
                  isComplete && "text-foreground/70",
                  !isActive && !isComplete && "text-foreground/80 group-hover:text-foreground"
                )}
              >
                {phase.shortName}
              </p>

              {/* Sub-phases indicator */}
              {phase.subPhases && (
                <div className="flex gap-1.5 justify-center items-center flex-wrap px-2">
                  {phase.subPhases.map((_, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "rounded-full transition-all duration-300",
                        currentSubPhase === idx && isActive
                          ? "bg-primary w-3 h-3 scale-125 shadow-lg"
                          : "bg-secondary/40 w-2 h-2 group-hover:bg-secondary/60"
                      )}
                    />
                  ))}
                </div>
              )}

              {/* Status Badge - Bottom aligned */}
              {(isActive || isComplete) && (
                <div className="mt-auto">
                  {isActive ? (
                    <span className="text-[10px] lg:text-xs font-display font-semibold text-primary bg-primary/20 px-2 py-1 rounded-full whitespace-nowrap border border-primary/30 shadow-sm">
                      ● CURRENT
                    </span>
                  ) : (
                    <span className="text-[10px] lg:text-xs font-display font-semibold text-foreground/60 bg-foreground/10 px-2 py-1 rounded-full whitespace-nowrap border border-foreground/20">
                      Done
                    </span>
                  )}
                </div>
              )}
            </div>


          </button>
        );
      })}
     </div>
   );
};

export const DesktopPhaseGrid = memo(DesktopPhaseGridComponent);
