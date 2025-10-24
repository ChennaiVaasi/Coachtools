import { useState } from "react";
import GameListTable from "@/components/GameListTable";
import SearchFilters from "@/components/SearchFilters";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

export default function GamesLibrary() {
  const [showFilters, setShowFilters] = useState(true);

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
    {
      id: "4",
      white: "Firouzja, Alireza",
      black: "Aronian, Levon",
      eco: "D37",
      result: "1-0" as const,
      event: "Grand Chess Tour 2024",
      date: "2024-06-10",
      evalCoverage: 78,
    },
    {
      id: "5",
      white: "So, Wesley",
      black: "Rapport, Richard",
      eco: "A45",
      result: "1/2-1/2" as const,
      event: "Sinquefield Cup 2024",
      date: "2024-08-22",
      evalCoverage: 91,
    },
  ];

  return (
    <div className="space-y-8" data-testid="page-games-library">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Games Library</h1>
        <p className="text-muted-foreground">
          Search and browse your chess game collection
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {showFilters ? (
          <>
            <div className="lg:col-span-1">
              <SearchFilters
                onSearch={(filters) => console.log("Search:", filters)}
                onReset={() => console.log("Reset filters")}
              />
            </div>
            <div className="lg:col-span-3">
              <GameListTable
                games={mockGames}
                currentPage={1}
                totalPages={25}
                onViewGame={(id) => console.log("View game:", id)}
                onPageChange={(page) => console.log("Page:", page)}
              />
            </div>
          </>
        ) : (
          <div className="lg:col-span-4">
            <div className="mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(true)}
                data-testid="button-show-filters"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Show Filters
              </Button>
            </div>
            <GameListTable
              games={mockGames}
              currentPage={1}
              totalPages={25}
              onViewGame={(id) => console.log("View game:", id)}
              onPageChange={(page) => console.log("Page:", page)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
