import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";

export interface SearchFiltersState {
  whitePlayer: string;
  blackPlayer: string;
  eco: string;
  event: string;
  result: string;
  dateFrom: string;
  dateTo: string;
}

interface SearchFiltersProps {
  onSearch?: (filters: SearchFiltersState) => void;
  onReset?: () => void;
}

export default function SearchFilters({ onSearch, onReset }: SearchFiltersProps) {
  const [filters, setFilters] = useState<SearchFiltersState>({
    whitePlayer: "",
    blackPlayer: "",
    eco: "",
    event: "",
    result: "",
    dateFrom: "",
    dateTo: "",
  });

  const handleChange = (field: keyof SearchFiltersState, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with filters:", filters);
    onSearch?.(filters);
  };

  const handleReset = () => {
    setFilters({
      whitePlayer: "",
      blackPlayer: "",
      eco: "",
      event: "",
      result: "",
      dateFrom: "",
      dateTo: "",
    });
    onReset?.();
  };

  return (
    <Card data-testid="card-search-filters">
      <CardHeader>
        <CardTitle>Search Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="whitePlayer">White Player</Label>
          <Input
            id="whitePlayer"
            placeholder="e.g. Carlsen, Magnus"
            value={filters.whitePlayer}
            onChange={(e) => handleChange("whitePlayer", e.target.value)}
            data-testid="input-white-player"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="blackPlayer">Black Player</Label>
          <Input
            id="blackPlayer"
            placeholder="e.g. Nakamura, Hikaru"
            value={filters.blackPlayer}
            onChange={(e) => handleChange("blackPlayer", e.target.value)}
            data-testid="input-black-player"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="eco">ECO Code</Label>
          <Select value={filters.eco} onValueChange={(value) => handleChange("eco", value)}>
            <SelectTrigger id="eco" data-testid="select-eco">
              <SelectValue placeholder="Select opening" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Openings</SelectItem>
              <SelectItem value="A">A - Flank Openings</SelectItem>
              <SelectItem value="B">B - Semi-Open Games</SelectItem>
              <SelectItem value="C">C - Open Games</SelectItem>
              <SelectItem value="D">D - Closed Games</SelectItem>
              <SelectItem value="E">E - Indian Defenses</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="event">Event</Label>
          <Input
            id="event"
            placeholder="e.g. Tata Steel"
            value={filters.event}
            onChange={(e) => handleChange("event", e.target.value)}
            data-testid="input-event"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="result">Result</Label>
          <Select value={filters.result} onValueChange={(value) => handleChange("result", value)}>
            <SelectTrigger id="result" data-testid="select-result">
              <SelectValue placeholder="Select result" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Results</SelectItem>
              <SelectItem value="1-0">1-0 (White wins)</SelectItem>
              <SelectItem value="0-1">0-1 (Black wins)</SelectItem>
              <SelectItem value="1/2-1/2">1/2-1/2 (Draw)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dateFrom">Date From</Label>
            <Input
              id="dateFrom"
              type="date"
              value={filters.dateFrom}
              onChange={(e) => handleChange("dateFrom", e.target.value)}
              data-testid="input-date-from"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateTo">Date To</Label>
            <Input
              id="dateTo"
              type="date"
              value={filters.dateTo}
              onChange={(e) => handleChange("dateTo", e.target.value)}
              data-testid="input-date-to"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button className="flex-1" onClick={handleSearch} data-testid="button-search">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button variant="outline" onClick={handleReset} data-testid="button-reset">
            <X className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
