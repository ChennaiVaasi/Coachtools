import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check } from "lucide-react";

interface FENDisplayProps {
  fen: string;
  evaluation?: number;
  depth?: number;
  isValid?: boolean;
}

export default function FENDisplay({ fen, evaluation, depth, isValid = true }: FENDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(fen);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatEvaluation = (evalScore: number) => {
    if (evalScore > 0) return `+${(evalScore / 100).toFixed(2)}`;
    return (evalScore / 100).toFixed(2);
  };

  return (
    <Card data-testid="card-fen-display">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Position FEN</CardTitle>
            <CardDescription>Forsyth-Edwards Notation</CardDescription>
          </div>
          {isValid && (
            <Badge variant="outline" className="bg-green-50 dark:bg-green-950" data-testid="badge-valid">
              <Check className="h-3 w-3 mr-1 text-green-600 dark:text-green-500" />
              Valid
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <div
            className="font-mono text-sm bg-muted p-3 rounded-md break-all"
            data-testid="text-fen"
          >
            {fen}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2"
            onClick={handleCopy}
            data-testid="button-copy-fen"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>

        {(evaluation !== undefined || depth !== undefined) && (
          <div className="grid grid-cols-2 gap-4 pt-2 border-t">
            {evaluation !== undefined && (
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Evaluation</div>
                <div
                  className={`text-2xl font-semibold ${
                    evaluation > 0
                      ? "text-green-600 dark:text-green-500"
                      : evaluation < 0
                      ? "text-red-600 dark:text-red-500"
                      : "text-muted-foreground"
                  }`}
                  data-testid="text-evaluation"
                >
                  {formatEvaluation(evaluation)}
                </div>
              </div>
            )}
            {depth !== undefined && (
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">Engine Depth</div>
                <div className="text-2xl font-semibold" data-testid="text-depth">
                  {depth}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
