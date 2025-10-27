import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Database } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default function DatabaseDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: database, isLoading } = useQuery<Database>({
    queryKey: ["/api/databases", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="space-y-6" data-testid="page-database-detail">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!database) {
    return (
      <div className="space-y-6" data-testid="page-database-detail">
        <div>
          <Button variant="ghost" asChild data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Databases
            </Link>
          </Button>
        </div>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FolderOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Database not found</h3>
            <p className="text-muted-foreground">
              The database you're looking for doesn't exist
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="page-database-detail">
      <div>
        <Button variant="ghost" asChild data-testid="button-back">
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Databases
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="text-3xl font-semibold mb-2" data-testid="text-database-name">
          {database.name}
        </h1>
        <p className="text-muted-foreground">Browse and search games in this database</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              File Size
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold" data-testid="text-file-size">
              {formatFileSize(database.fileSize)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Games
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold" data-testid="text-total-games">
              {database.totalGames?.toLocaleString() || "Unknown"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Uploaded
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold" data-testid="text-upload-date">
              {formatDistanceToNow(new Date(database.uploadDate), { addSuffix: true })}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Database Information</CardTitle>
          <CardDescription>Details about this PGN database</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Filename</p>
            <p className="text-sm" data-testid="text-filename">{database.filename}</p>
          </div>
          {database.lastAccessed && (
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Last Accessed</p>
              <p className="text-sm" data-testid="text-last-accessed">
                {formatDistanceToNow(new Date(database.lastAccessed), { addSuffix: true })}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <FolderOpen className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">Game browsing coming soon</h3>
          <p className="text-muted-foreground mb-6">
            The ability to search and browse games within this database will be available soon
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
