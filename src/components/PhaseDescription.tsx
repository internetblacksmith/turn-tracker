import { memo } from "react";
import { cn } from "@/lib/utils";

interface PhaseDescriptionProps {
  description: string;
  activePlayer: 1 | 2;
}

const PhaseDescriptionComponent = ({
  description,
  activePlayer,
}: PhaseDescriptionProps) => {
  return (
    <div
      className={cn(
        "rounded-lg border mb-2 md:mb-3",
        "p-2 md:p-3 lg:p-4",
        "text-xs md:text-sm",
        activePlayer === 1
          ? "border-blue-500/30 bg-blue-500/5"
          : "border-red-500/30 bg-red-500/5"
      )}
    >
      <p className="text-muted-foreground leading-relaxed">{description}</p>
     </div>
   );
};

export const PhaseDescription = memo(PhaseDescriptionComponent);
