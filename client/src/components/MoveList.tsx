import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface Move {
  number: number;
  white?: string;
  black?: string;
  whiteEval?: number;
  blackEval?: number;
}

interface MoveListProps {
  moves: Move[];
  currentMove?: number;
  onMoveClick?: (moveNumber: number, color: "white" | "black") => void;
}

export default function MoveList({ moves, currentMove = 0, onMoveClick }: MoveListProps) {
  const [selectedMove, setSelectedMove] = useState<{ number: number; color: "white" | "black" } | null>(null);

  const handleMoveClick = (moveNumber: number, color: "white" | "black") => {
    setSelectedMove({ number: moveNumber, color });
    onMoveClick?.(moveNumber, color);
  };

  const formatEval = (evalScore?: number) => {
    if (evalScore === undefined) return "";
    if (evalScore > 0) return `+${(evalScore / 100).toFixed(2)}`;
    return (evalScore / 100).toFixed(2);
  };

  return (
    <Card data-testid="card-movelist">
      <CardHeader>
        <CardTitle>Move List</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-1 font-mono text-sm">
            {moves.map((move) => (
              <div key={move.number} className="flex items-center gap-2" data-testid={`move-${move.number}`}>
                <span className="text-muted-foreground w-8 text-right">
                  {move.number}.
                </span>
                {move.white && (
                  <button
                    className={`flex-1 text-left px-2 py-1 rounded hover-elevate ${
                      selectedMove?.number === move.number && selectedMove?.color === "white"
                        ? "bg-primary text-primary-foreground"
                        : ""
                    }`}
                    onClick={() => handleMoveClick(move.number, "white")}
                    data-testid={`move-white-${move.number}`}
                  >
                    <span>{move.white}</span>
                    {move.whiteEval !== undefined && (
                      <span className="text-xs ml-2 text-muted-foreground">
                        {formatEval(move.whiteEval)}
                      </span>
                    )}
                  </button>
                )}
                {move.black && (
                  <button
                    className={`flex-1 text-left px-2 py-1 rounded hover-elevate ${
                      selectedMove?.number === move.number && selectedMove?.color === "black"
                        ? "bg-primary text-primary-foreground"
                        : ""
                    }`}
                    onClick={() => handleMoveClick(move.number, "black")}
                    data-testid={`move-black-${move.number}`}
                  >
                    <span>{move.black}</span>
                    {move.blackEval !== undefined && (
                      <span className="text-xs ml-2 text-muted-foreground">
                        {formatEval(move.blackEval)}
                      </span>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
