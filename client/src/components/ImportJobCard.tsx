import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileText, Check, X, Clock, AlertCircle } from "lucide-react";

export interface ImportJob {
  id: string;
  filename: string;
  status: "processing" | "completed" | "failed" | "queued";
  totalGames: number;
  parsed: number;
  imported: number;
  duplicates: number;
  failed: number;
  timestamp: Date;
  duration?: string;
}

interface ImportJobCardProps {
  job: ImportJob;
  onViewDetails?: (id: string) => void;
  onRetry?: (id: string) => void;
}

export default function ImportJobCard({ job, onViewDetails, onRetry }: ImportJobCardProps) {
  const getStatusColor = (status: ImportJob["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-600 dark:bg-green-700";
      case "failed":
        return "bg-red-600 dark:bg-red-700";
      case "processing":
        return "bg-blue-600 dark:bg-blue-700";
      case "queued":
        return "bg-yellow-600 dark:bg-yellow-700";
      default:
        return "bg-gray-600";
    }
  };

  const getStatusIcon = (status: ImportJob["status"]) => {
    switch (status) {
      case "completed":
        return <Check className="h-4 w-4" />;
      case "failed":
        return <X className="h-4 w-4" />;
      case "processing":
        return <Clock className="h-4 w-4 animate-spin" />;
      case "queued":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const progress = job.totalGames > 0 ? (job.imported / job.totalGames) * 100 : 0;

  return (
    <Card className="hover-elevate" data-testid={`card-importjob-${job.id}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex-1 min-w-0">
          <CardTitle className="text-lg font-semibold truncate">{job.filename}</CardTitle>
          <CardDescription className="text-sm">
            {job.timestamp.toLocaleDateString()} at {job.timestamp.toLocaleTimeString()}
          </CardDescription>
        </div>
        <Badge
          className={`${getStatusColor(job.status)} text-white flex items-center gap-1`}
          data-testid={`badge-status-${job.id}`}
        >
          {getStatusIcon(job.status)}
          {job.status.toUpperCase()}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {job.status === "processing" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium" data-testid={`text-progress-${job.id}`}>
                {job.imported.toLocaleString()} / {job.totalGames.toLocaleString()}
              </span>
            </div>
            <Progress value={progress} className="h-2" data-testid={`progress-bar-${job.id}`} />
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Total Games</div>
            <div className="text-xl font-semibold" data-testid={`text-total-${job.id}`}>
              {job.totalGames.toLocaleString()}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Imported</div>
            <div className="text-xl font-semibold text-green-600 dark:text-green-500" data-testid={`text-imported-${job.id}`}>
              {job.imported.toLocaleString()}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Duplicates</div>
            <div className="text-xl font-semibold text-yellow-600 dark:text-yellow-500" data-testid={`text-duplicates-${job.id}`}>
              {job.duplicates.toLocaleString()}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Failed</div>
            <div className="text-xl font-semibold text-red-600 dark:text-red-500" data-testid={`text-failed-${job.id}`}>
              {job.failed.toLocaleString()}
            </div>
          </div>
        </div>

        {job.duration && (
          <div className="text-sm text-muted-foreground">
            Duration: <span className="font-medium">{job.duration}</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails?.(job.id)}
            data-testid={`button-viewdetails-${job.id}`}
          >
            <FileText className="h-4 w-4 mr-2" />
            View Details
          </Button>
          {job.status === "failed" && onRetry && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRetry(job.id)}
              data-testid={`button-retry-${job.id}`}
            >
              Retry
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
