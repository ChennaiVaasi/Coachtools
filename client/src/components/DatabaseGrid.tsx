import { Database } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FolderOpen, MoreVertical, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { Link } from "wouter";

interface DatabaseGridProps {
  databases: Database[];
  onDelete?: (id: string) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default function DatabaseGrid({ databases, onDelete }: DatabaseGridProps) {
  if (databases.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <FolderOpen className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No databases yet</h3>
        <p className="text-muted-foreground mb-6">
          Upload your first PGN database to get started
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {databases.map((db) => (
        <Card
          key={db.id}
          className="hover-elevate active-elevate-2 overflow-visible"
          data-testid={`database-card-${db.id}`}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <Link href={`/database/${db.id}`}>
                <div className="flex-1 cursor-pointer" data-testid={`link-database-${db.id}`}>
                  <div className="flex items-center justify-center w-16 h-16 mb-2 bg-muted rounded-md">
                    <FolderOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 -mt-2 -mr-2"
                    data-testid={`button-menu-${db.id}`}
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => onDelete?.(db.id)}
                    data-testid={`button-delete-${db.id}`}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <Link href={`/database/${db.id}`}>
              <div className="cursor-pointer">
                <h3
                  className="font-medium text-sm mb-1 truncate"
                  title={db.name}
                  data-testid={`text-database-name-${db.id}`}
                >
                  {db.name}
                </h3>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(db.fileSize)}
                  </p>
                  {db.totalGames && (
                    <p className="text-xs text-muted-foreground">
                      {db.totalGames.toLocaleString()} games
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(db.uploadDate), { addSuffix: true })}
                  </p>
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
