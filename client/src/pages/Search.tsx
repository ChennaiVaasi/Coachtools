import { useState, useEffect, useCallback } from "react";
import ChessBoard from "@/components/ChessBoard";
import BoardControls from "@/components/BoardControls";
import GameListTable from "@/components/GameListTable";
import FENDisplay from "@/components/FENDisplay";
import SearchFilters from "@/components/SearchFilters";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Database } from "lucide-react";
import { Link } from "wouter";

const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export default function Search() {
  const [currentFen, setCurrentFen] = useState(INITIAL_FEN);
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Mock games for demonstration
  const mockGames = [
    {
      id: "1",
      white: "Carlsen, Magnus",
      black: "Nakamura, Hikaru",
      eco: "C42",
      result: "1-0" as const,
      event: "Tata Steel Masters 2024",
      date: "2024-01-15",
      evalCoverage: 85,
    },
    {
      id: "2",
      white: "Caruana, Fabiano",
      black: "Ding, Liren",
      eco: "E97",
      result: "1/2-1/2" as const,
      event: "Candidates Tournament 2024",
      date: "2024-03-20",
      evalCoverage: 100,
    },
    {
      id: "3",
      white: "Nepomniachtchi, Ian",
      black: "Giri, Anish",
      eco: "B90",
      result: "0-1" as const,
      event: "Norway Chess 2024",
      date: "2024-05-28",
      evalCoverage: 62,
    },
  ];

  const handlePositionChange = useCallback((fen: string) => {
    setCurrentFen(fen);
    setMoveHistory((prev) => [...prev, fen]);
  }, []);

  const handleReset = () => {
    setCurrentFen(INITIAL_FEN);
    setMoveHistory([]);
  };

  const handleUndo = () => {
    if (moveHistory.length > 1) {
      const newHistory = moveHistory.slice(0, -1);
      setMoveHistory(newHistory);
      setCurrentFen(newHistory[newHistory.length - 1] || INITIAL_FEN);
    } else if (moveHistory.length === 1) {
      setMoveHistory([]);
      setCurrentFen(INITIAL_FEN);
    }
  };

  // Auto-search when position changes (debounced)
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      // Simulate search based on position
      console.log("Searching for position:", currentFen);
      setSearchResults(mockGames);
      setIsSearching(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentFen]);

  return (
    <div className="space-y-6" data-testid="page-search">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Position Search</h1>
          <p className="text-muted-foreground">
            Make moves on the board to find matching games
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild data-testid="button-import-games">
            <Link href="/import-jobs">
              <FileText className="h-4 w-4 mr-2" />
              Import More Games
            </Link>
          </Button>
          <Badge variant="outline" data-testid="badge-result-count">
            <Database className="h-3 w-3 mr-1" />
            {searchResults.length} games found
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left side: Interactive Board */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Board</CardTitle>
              <CardDescription>
                Click pieces to make moves
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <ChessBoard
                fen={currentFen}
                size={400}
                interactive={true}
                onPositionChange={handlePositionChange}
              />
              <div className="w-full flex flex-col gap-3">
                <BoardControls
                  onReset={handleReset}
                  onUndo={handleUndo}
                  canUndo={moveHistory.length > 0}
                />
                <FENDisplay
                  fen={currentFen}
                  evaluation={0}
                  depth={0}
                  isValid={true}
                />
              </div>
            </CardContent>
          </Card>

          {showFilters && (
            <SearchFilters
              onSearch={(filters) => console.log("Additional filters:", filters)}
              onReset={() => console.log("Reset filters")}
            />
          )}
          
          {!showFilters && (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowFilters(true)}
              data-testid="button-show-filters"
            >
              Show Advanced Filters
            </Button>
          )}
        </div>

        {/* Right side: Search Results */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle>Matching Games</CardTitle>
                  <CardDescription>
                    {isSearching ? "Searching..." : `Games that reached this position`}
                  </CardDescription>
                </div>
                {showFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(false)}
                    data-testid="button-hide-filters"
                  >
                    Hide Filters
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {searchResults.length > 0 ? (
                <GameListTable
                  games={searchResults}
                  currentPage={1}
                  totalPages={1}
                  onViewGame={(id) => console.log("View game:", id)}
                  onPageChange={(page) => console.log("Page:", page)}
                />
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  {isSearching ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
                      <p>Searching database...</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-4">
                      <Database className="h-12 w-12 text-muted-foreground/50" />
                      <div>
                        <p className="font-medium">No games found</p>
                        <p className="text-sm">Try a different position or import more games</p>
                      </div>
                      <Button asChild data-testid="button-import-empty">
                        <Link href="/import-jobs">
                          <FileText className="h-4 w-4 mr-2" />
                          Import PGN Files
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
