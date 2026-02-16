import { memo } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationControlsProps {
  onPrevStep: () => void;
  onNextStep: () => void;
  onPassTurn: () => void;
  onReset: () => void;
  disablePrev: boolean;
}

const NavigationControlsComponent = ({
  onPrevStep,
  onNextStep,
  onPassTurn,
  onReset,
  disablePrev,
}: NavigationControlsProps) => {
  return (
    <div className="flex gap-2 md:gap-3">
      <Button
        variant="mtg-outline"
        size="default"
        className="flex-1 h-11 md:h-12 lg:h-14 text-sm md:text-base"
        onClick={onPrevStep}
        disabled={disablePrev}
        aria-label="Previous step"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </Button>
      <Button
        variant="mtg"
        size="default"
        className="flex-[2] h-11 md:h-12 lg:h-14 text-sm md:text-base lg:text-lg"
        onClick={onNextStep}
        aria-label="Next step"
      >
        Next
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </Button>
      <Button
        variant="mtg-outline"
        size="default"
        className="h-11 md:h-12 lg:h-14 px-3 md:px-4"
        onClick={onPassTurn}
        title="Pass Turn"
        aria-label="Pass turn to next player"
      >
        <SkipForward className="w-4 h-4 md:w-5 md:h-5" />
      </Button>
      <Button
        variant="mtg-ghost"
        size="default"
        className="h-11 md:h-12 lg:h-14 px-3 md:px-4"
        onClick={onReset}
        title="Reset Game"
        aria-label="Reset game to starting state"
      >
        <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />
      </Button>
     </div>
   );
};

export const NavigationControls = memo(NavigationControlsComponent);
