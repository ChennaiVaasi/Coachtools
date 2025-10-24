import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Upload, X, FileText } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface UploadFile {
  file: File;
  progress: number;
  status: "pending" | "uploading" | "completed" | "error";
}

interface PGNUploadPanelProps {
  onUpload?: (files: File[], options: { deduplicate: boolean; autoEvaluate: boolean }) => void;
}

export default function PGNUploadPanel({ onUpload }: PGNUploadPanelProps) {
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [deduplicate, setDeduplicate] = useState(true);
  const [autoEvaluate, setAutoEvaluate] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map((file) => ({
      file,
      progress: 0,
      status: "pending" as const,
    }));
    setUploadFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/x-chess-pgn": [".pgn"],
      "text/plain": [".pgn"],
    },
  });

  const removeFile = (index: number) => {
    setUploadFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = () => {
    console.log("Uploading files with options:", { deduplicate, autoEvaluate });
    onUpload?.(uploadFiles.map((f) => f.file), { deduplicate, autoEvaluate });
    setUploadFiles([]);
  };

  return (
    <Card data-testid="card-upload-panel">
      <CardHeader>
        <CardTitle>Upload PGN Files</CardTitle>
        <CardDescription>
          Drag and drop your chess game files or click to browse
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-md p-12 text-center cursor-pointer transition-colors hover-elevate ${
            isDragActive ? "border-primary bg-primary/5" : "border-border"
          }`}
          data-testid="dropzone-upload"
        >
          <input {...getInputProps()} data-testid="input-file-upload" />
          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          {isDragActive ? (
            <p className="text-lg font-medium">Drop the files here...</p>
          ) : (
            <>
              <p className="text-lg font-medium mb-2">
                Drop PGN files here or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports .pgn files up to 1GB
              </p>
            </>
          )}
        </div>

        {uploadFiles.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-medium">Selected Files ({uploadFiles.length})</h3>
            {uploadFiles.map((uploadFile, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-md border bg-card"
                data-testid={`file-item-${index}`}
              >
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{uploadFile.file.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {(uploadFile.file.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(index)}
                  data-testid={`button-remove-${index}`}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4 pt-4 border-t">
          <h3 className="font-medium">Upload Options</h3>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="deduplicate"
              checked={deduplicate}
              onCheckedChange={(checked) => setDeduplicate(checked as boolean)}
              data-testid="checkbox-deduplicate"
            />
            <Label htmlFor="deduplicate" className="text-sm cursor-pointer">
              Auto-deduplicate games (skip duplicate games during import)
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="autoEvaluate"
              checked={autoEvaluate}
              onCheckedChange={(checked) => setAutoEvaluate(checked as boolean)}
              data-testid="checkbox-autoevaluate"
            />
            <Label htmlFor="autoEvaluate" className="text-sm cursor-pointer">
              Auto-evaluate positions (run Stockfish analysis on unannotated positions)
            </Label>
          </div>
        </div>

        <Button
          className="w-full"
          disabled={uploadFiles.length === 0}
          onClick={handleUpload}
          data-testid="button-start-upload"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload {uploadFiles.length > 0 && `${uploadFiles.length} file${uploadFiles.length > 1 ? "s" : ""}`}
        </Button>
      </CardContent>
    </Card>
  );
}
