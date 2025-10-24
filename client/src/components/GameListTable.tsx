import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";

export interface ChessGame {
  id: string;
  white: string;
  black: string;
  eco: string;
  result: "1-0" | "0-1" | "1/2-1/2";
  event: string;
  date: string;
  evalCoverage: number;
}

interface GameListTableProps {
  games: ChessGame[];
  onViewGame?: (id: string) => void;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export default function GameListTable({
  games,
  onViewGame,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}: GameListTableProps) {
  const [sortColumn, setSortColumn] = useState<keyof ChessGame | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (column: keyof ChessGame) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
    console.log(`Sorting by ${column} ${sortDirection}`);
  };

  const getResultColor = (result: ChessGame["result"]) => {
    switch (result) {
      case "1-0":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "0-1":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "1/2-1/2":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  return (
    <div className="space-y-4" data-testid="table-games">
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead
                className="cursor-pointer hover-elevate"
                onClick={() => handleSort("white")}
                data-testid="header-white"
              >
                White
              </TableHead>
              <TableHead
                className="cursor-pointer hover-elevate"
                onClick={() => handleSort("black")}
                data-testid="header-black"
              >
                Black
              </TableHead>
              <TableHead
                className="cursor-pointer hover-elevate"
                onClick={() => handleSort("eco")}
                data-testid="header-eco"
              >
                ECO
              </TableHead>
              <TableHead data-testid="header-result">Result</TableHead>
              <TableHead
                className="cursor-pointer hover-elevate"
                onClick={() => handleSort("event")}
                data-testid="header-event"
              >
                Event
              </TableHead>
              <TableHead
                className="cursor-pointer hover-elevate"
                onClick={() => handleSort("date")}
                data-testid="header-date"
              >
                Date
              </TableHead>
              <TableHead data-testid="header-eval">Eval Coverage</TableHead>
              <TableHead data-testid="header-actions">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {games.map((game) => (
              <TableRow
                key={game.id}
                className="hover-elevate"
                data-testid={`row-game-${game.id}`}
              >
                <TableCell className="font-medium" data-testid={`text-white-${game.id}`}>
                  {game.white}
                </TableCell>
                <TableCell className="font-medium" data-testid={`text-black-${game.id}`}>
                  {game.black}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" data-testid={`badge-eco-${game.id}`}>
                    {game.eco}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getResultColor(game.result)} data-testid={`badge-result-${game.id}`}>
                    {game.result}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-xs truncate" data-testid={`text-event-${game.id}`}>
                  {game.event}
                </TableCell>
                <TableCell data-testid={`text-date-${game.id}`}>{game.date}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${game.evalCoverage}%` }}
                        data-testid={`progress-eval-${game.id}`}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {game.evalCoverage}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewGame?.(game.id)}
                    data-testid={`button-view-${game.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => onPageChange?.(currentPage - 1)}
              data-testid="button-prev-page"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => onPageChange?.(currentPage + 1)}
              data-testid="button-next-page"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
