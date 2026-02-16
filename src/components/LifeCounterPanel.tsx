import { memo } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useHoldToRepeat } from "@/hooks/useHoldToRepeat";

interface LifeCounterPanelProps {
  playerName: string;
  playerNumber: 1 | 2;
  life: number;
  isActive: boolean;
  onLifeChange: (newLife: number) => void;
}

const LifeCounterPanelComponent = ({
  playerName,
  playerNumber,
  life,
  isActive,
  onLifeChange,
}: LifeCounterPanelProps) => {
  const colorClass = playerNumber === 1 ? "blue" : "red";
  const minusHold = useHoldToRepeat(() => onLifeChange(life - 1));
  const plusHold = useHoldToRepeat(() => onLifeChange(life + 1));

  return (
    <div
      className={cn(
        "flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1 md:py-2 rounded-lg border",
        isActive
          ? `border-${colorClass}-500 bg-${colorClass}-500/10`
          : "border-border bg-card/50"
      )}
    >
      <button
        {...minusHold}
        className={cn(
          "flex items-center justify-center hover:bg-opacity-20 rounded select-none touch-none transition-colors",
          "h-7 w-7 md:h-9 md:w-9",
          `text-${colorClass}-400 hover:bg-${colorClass}-500/20`
        )}
        aria-label={`Decrease ${playerName} life`}
      >
        <Minus className="h-4 w-4 md:h-5 md:w-5" />
      </button>
      <div className="text-center min-w-[2.5rem] md:min-w-[3rem]">
        <div className={cn("font-medium", `text-${colorClass}-400`, "text-[10px] md:text-xs")}>
          {playerName}
        </div>
        <div className={cn("font-bold leading-none", `text-${colorClass}-400`, "text-lg md:text-2xl")}>
          {life}
        </div>
      </div>
      <button
        {...plusHold}
        className={cn(
          "flex items-center justify-center hover:bg-opacity-20 rounded select-none touch-none transition-colors",
          "h-7 w-7 md:h-9 md:w-9",
          `text-${colorClass}-400 hover:bg-${colorClass}-500/20`
        )}
        aria-label={`Increase ${playerName} life`}
      >
        <Plus className="h-4 w-4 md:h-5 md:w-5" />
      </button>
     </div>
   );
};

export const LifeCounterPanel = memo(LifeCounterPanelComponent);
