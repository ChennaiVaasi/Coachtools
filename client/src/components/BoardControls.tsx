import { Button } from "@/components/ui/button";
import { RotateCcw, Undo } from "lucide-react";

interface BoardControlsProps {
  onReset: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export default function BoardControls({ onReset, onUndo, canUndo }: BoardControlsProps) {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={onUndo}
        disabled={!canUndo}
        data-testid="button-undo"
      >
        <Undo className="h-4 w-4 mr-2" />
        Undo
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={onReset}
        data-testid="button-reset"
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset
      </Button>
    </div>
  );
}
