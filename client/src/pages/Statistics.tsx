import StatCard from "@/components/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Target, TrendingUp, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Statistics() {
  const topOpenings = [
    { eco: "C42", name: "Petrov Defense", games: 45230, winRate: 52.3 },
    { eco: "E97", name: "King's Indian Defense", games: 38650, winRate: 48.7 },
    { eco: "B90", name: "Sicilian Najdorf", games: 52180, winRate: 51.2 },
    { eco: "D37", name: "Queen's Gambit Declined", games: 41920, winRate: 49.8 },
    { eco: "C67", name: "Ruy Lopez, Berlin Defense", games: 35470, winRate: 50.5 },
  ];

  return (
    <div className="space-y-8" data-testid="page-statistics">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Statistics</h1>
        <p className="text-muted-foreground">
          Aggregate statistics and insights from your database
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Games"
          value={1245830}
          description="all time"
          icon={Database}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Unique Positions"
          value={25643200}
          description="deduplicated"
          icon={Target}
        />
        <StatCard
          title="Players Tracked"
          value={8542}
          description="from 2020+"
          icon={Users}
          trend={{ value: 5.3, isPositive: true }}
        />
        <StatCard
          title="Eval Coverage"
          value="87%"
          description="analyzed"
          icon={TrendingUp}
          trend={{ value: 3.1, isPositive: true }}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Openings by Frequency</CardTitle>
          <CardDescription>Most common opening systems in the database</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topOpenings.map((opening, index) => (
              <div key={opening.eco} className="flex items-center gap-4" data-testid={`opening-${opening.eco}`}>
                <div className="text-2xl font-semibold text-muted-foreground w-8">
                  #{index + 1}
                </div>
                <Badge variant="outline" className="font-mono">
                  {opening.eco}
                </Badge>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{opening.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-xs">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(opening.games / 52180) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {opening.games.toLocaleString()} games
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Win Rate</div>
                  <div className="font-semibold">{opening.winRate}%</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload Activity</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Uploads</span>
                <span className="font-medium">45</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Games Imported</span>
                <span className="font-medium">158,420</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Average per Upload</span>
                <span className="font-medium">3,520</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Deduplication Rate</span>
                <span className="font-medium">8.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Evaluation Progress</CardTitle>
            <CardDescription>Engine analysis coverage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Positions Analyzed</span>
                <span className="font-medium">22,309,584</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Pending Analysis</span>
                <span className="font-medium">3,333,616</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Average Depth</span>
                <span className="font-medium">18.5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Analysis Rate</span>
                <span className="font-medium">~8.2 pos/sec</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
