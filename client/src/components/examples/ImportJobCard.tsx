import ImportJobCard from "../ImportJobCard";

export default function ImportJobCardExample() {
  const mockJob = {
    id: "job-123",
    filename: "TWIC_2024_games.pgn",
    status: "processing" as const,
    totalGames: 50000,
    parsed: 45230,
    imported: 42180,
    duplicates: 2850,
    failed: 200,
    timestamp: new Date(),
  };

  return (
    <div className="p-8 max-w-2xl">
      <ImportJobCard
        job={mockJob}
        onViewDetails={(id) => console.log("View details for job:", id)}
        onRetry={(id) => console.log("Retry job:", id)}
      />
    </div>
  );
}
