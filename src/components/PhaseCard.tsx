import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface PhaseCardProps {
  name: string;
  subPhases?: string[];
  isActive: boolean;
  isComplete: boolean;
  phaseIndex: number;
  currentSubPhase?: number;
  onClick: () => void;
}

const PhaseCard = ({
  name,
  subPhases,
  isActive,
  isComplete,
  phaseIndex,
  currentSubPhase,
  onClick,
}: PhaseCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-lg transition-all duration-300 border-2",
        "hover:scale-[1.02] active:scale-[0.98]",
        isActive && "card-frame glow-active animate-pulse-glow",
        isComplete && !isActive && "bg-phase-complete/30 border-phase-complete/50",
        !isActive && !isComplete && "bg-secondary/30 border-border/30 hover:border-border/60"
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <h3
          className={cn(
            "font-display text-lg tracking-wide transition-colors",
            isActive && "text-primary text-glow",
            isComplete && !isActive && "text-muted-foreground",
            !isActive && !isComplete && "text-foreground/80"
          )}
        >
          {name}
        </h3>
        {isComplete && !isActive && (
          <Check className="w-5 h-5 text-primary/60" />
        )}
        {isActive && (
          <span className="text-xs font-display text-primary bg-primary/20 px-2 py-1 rounded">
            CURRENT
          </span>
        )}
      </div>

      {subPhases && subPhases.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {subPhases.map((sub, idx) => (
            <span
              key={idx}
              className={cn(
                "text-xs px-2 py-1 rounded-md transition-all font-body",
                isActive && currentSubPhase === idx &&
                  "bg-primary text-primary-foreground",
                isActive && currentSubPhase !== idx &&
                  "bg-secondary/50 text-foreground/70",
                !isActive && isComplete && "bg-phase-complete/20 text-muted-foreground",
                !isActive && !isComplete && "bg-secondary/30 text-muted-foreground"
              )}
            >
              {sub}
            </span>
          ))}
        </div>
      )}
    </button>
  );
};

export default PhaseCard;
