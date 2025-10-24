import StatCard from "@/components/StatCard";
import ImportJobCard from "@/components/ImportJobCard";
import { Database, FileText, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Dashboard() {
  const recentJobs = [
    {
      id: "job-1",
      filename: "TWIC_2024_1485.pgn",
      status: "completed" as const,
      totalGames: 3200,
      parsed: 3200,
      imported: 3050,
      duplicates: 145,
      failed: 5,
      timestamp: new Date(Date.now() - 3600000),
      duration: "2m 15s",
    },
    {
      id: "job-2",
      filename: "Candidates_2024.pgn",
      status: "processing" as const,
      totalGames: 156,
      parsed: 120,
      imported: 115,
      duplicates: 5,
      failed: 0,
      timestamp: new Date(),
    },
  ];

  return (
    <div className="space-y-8" data-testid="page-dashboard">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your chess reference database
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Games"
          value={1245830}
          description="from all sources"
          icon={Database}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Recent Imports"
          value={45}
          description="in last 30 days"
          icon={FileText}
        />
        <StatCard
          title="Positions Indexed"
          value={25643200}
          description="unique positions"
          icon={Target}
          trend={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          title="Eval Coverage"
          value="87%"
          description="positions analyzed"
          icon={TrendingUp}
          trend={{ value: 3.1, isPositive: true }}
        />
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Recent Import Jobs</h2>
        <Button asChild data-testid="button-view-all-jobs">
          <Link href="/import-jobs">View All Jobs</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recentJobs.map((job) => (
          <ImportJobCard
            key={job.id}
            job={job}
            onViewDetails={(id) => console.log("View details:", id)}
            onRetry={(id) => console.log("Retry job:", id)}
          />
        ))}
      </div>

      <div className="flex gap-4">
        <Button asChild data-testid="button-import-new">
          <Link href="/import-jobs">
            <FileText className="h-4 w-4 mr-2" />
            Import New PGN
          </Link>
        </Button>
        <Button variant="outline" asChild data-testid="button-browse-games">
          <Link href="/search">
            <Database className="h-4 w-4 mr-2" />
            Search Games
          </Link>
        </Button>
      </div>
    </div>
  );
}
