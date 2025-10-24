import { useState } from "react";
import ChessBoard from "@/components/ChessBoard";
import FENDisplay from "@/components/FENDisplay";
import MoveList from "@/components/MoveList";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function PositionSearch() {
  const [fenInput, setFenInput] = useState("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
  const [currentFen, setCurrentFen] = useState("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");

  const mockMoves = [
    { number: 1, white: "e4", black: "e5", whiteEval: 30, blackEval: 25 },
    { number: 2, white: "Nf3", black: "Nc6", whiteEval: 28, blackEval: 22 },
    { number: 3, white: "Bc4", black: "Bc5", whiteEval: 35, blackEval: 30 },
    { number: 4, white: "c3", black: "Nf6", whiteEval: 20, blackEval: 18 },
  ];

  const handleSearch = () => {
    setCurrentFen(fenInput);
    console.log("Searching for FEN:", fenInput);
  };

  return (
    <div className="space-y-8" data-testid="page-position-search">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Position Search</h1>
        <p className="text-muted-foreground">
          Search for specific positions using FEN notation
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>FEN Search</CardTitle>
          <CardDescription>
            Enter a FEN string to find matching positions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter FEN notation..."
              value={fenInput}
              onChange={(e) => setFenInput(e.target.value)}
              className="font-mono"
              data-testid="input-fen-search"
            />
            <Button onClick={handleSearch} data-testid="button-search-fen">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Position Viewer</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ChessBoard fen={currentFen} size={480} />
            </CardContent>
          </Card>

          <FENDisplay
            fen={currentFen}
            evaluation={30}
            depth={20}
            isValid={true}
          />
        </div>

        <div>
          <MoveList
            moves={mockMoves}
            onMoveClick={(num, color) => console.log(`Move ${num} ${color} clicked`)}
          />
        </div>
      </div>
    </div>
  );
}
