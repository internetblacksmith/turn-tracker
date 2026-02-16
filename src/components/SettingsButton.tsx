import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SettingsButtonProps {
  onClick: () => void;
  visible?: "mobile" | "desktop" | "both";
}

export const SettingsButton = ({
  onClick,
  visible = "both",
}: SettingsButtonProps) => {
  const mobileClass = visible === "mobile" || visible === "both" ? "flex lg:hidden" : "hidden";
  const desktopClass = visible === "desktop" || visible === "both" ? "hidden lg:flex" : "hidden";
  const containerClass = visible === "desktop" ? "absolute top-4 right-4" : "flex justify-end";

  return (
    <div className={`${mobileClass} ${desktopClass} ${containerClass}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={onClick}
        className="h-8 w-8 p-0"
        aria-label="Open settings"
      >
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  );
};
