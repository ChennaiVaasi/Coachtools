import DatabaseGrid from "@/components/DatabaseGrid";
import UploadDatabaseDialog from "@/components/UploadDatabaseDialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Database as DatabaseType } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Dashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: databases, isLoading } = useQuery<DatabaseType[]>({
    queryKey: ["/api/databases"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/databases/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/databases"] });
      toast({
        title: "Success",
        description: "Database deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete database",
        variant: "destructive",
      });
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this database?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-8" data-testid="page-dashboard">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">My Databases</h1>
          <p className="text-muted-foreground">
            Manage and browse your PGN database collection
          </p>
        </div>
        <UploadDatabaseDialog />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-md" />
          ))}
        </div>
      ) : (
        <DatabaseGrid databases={databases || []} onDelete={handleDelete} />
      )}
    </div>
  );
}
