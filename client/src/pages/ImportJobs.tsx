import { useState } from "react";
import PGNUploadPanel from "@/components/PGNUploadPanel";
import ImportJobCard from "@/components/ImportJobCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ImportJobs() {
  const [activeTab, setActiveTab] = useState("upload");

  const allJobs = [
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
    {
      id: "job-3",
      filename: "Tata_Steel_2024.pgn",
      status: "queued" as const,
      totalGames: 450,
      parsed: 0,
      imported: 0,
      duplicates: 0,
      failed: 0,
      timestamp: new Date(Date.now() + 600000),
    },
    {
      id: "job-4",
      filename: "corrupted_games.pgn",
      status: "failed" as const,
      totalGames: 1000,
      parsed: 850,
      imported: 720,
      duplicates: 120,
      failed: 130,
      timestamp: new Date(Date.now() - 7200000),
      duration: "1m 45s",
    },
  ];

  return (
    <div className="space-y-8" data-testid="page-import-jobs">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Import Jobs</h1>
        <p className="text-muted-foreground">
          Upload PGN files and monitor import progress
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList data-testid="tabs-import">
          <TabsTrigger value="upload" data-testid="tab-upload">
            Upload New
          </TabsTrigger>
          <TabsTrigger value="jobs" data-testid="tab-jobs">
            All Jobs ({allJobs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-6">
          <div className="max-w-3xl">
            <PGNUploadPanel
              onUpload={(files, options) => {
                console.log("Upload triggered:", files, options);
                setActiveTab("jobs");
              }}
            />
          </div>
        </TabsContent>

        <TabsContent value="jobs" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {allJobs.map((job) => (
              <ImportJobCard
                key={job.id}
                job={job}
                onViewDetails={(id) => console.log("View details:", id)}
                onRetry={(id) => console.log("Retry job:", id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
