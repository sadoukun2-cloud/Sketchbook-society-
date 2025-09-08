import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { CloudUpload } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function Admin() {
  const [title, setTitle] = useState("");
  const [chapter, setChapter] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (data: FormData) => {
      // Simulate progress updates
      const xhr = new XMLHttpRequest();
      
      return new Promise((resolve, reject) => {
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const progress = Math.round((e.loaded / e.total) * 100);
            setUploadProgress(progress);
          }
        });

        xhr.addEventListener('load', () => {
          setUploadProgress(100);
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(new Error(`HTTP ${xhr.status}: ${xhr.statusText}`));
          }
        });

        xhr.addEventListener('error', () => {
          reject(new Error('Upload failed'));
        });

        xhr.open('POST', `/api/manga/${encodeURIComponent(title)}/upload`);
        xhr.send(data);
      });
    },
    onSuccess: (data: any) => {
      toast({
        title: "Upload Successful",
        description: `Chapter uploaded with ${data.imageCount} images`,
      });
      
      // Reset form
      setTitle("");
      setChapter("");
      setFiles(null);
      setUploadProgress(0);
      
      // Reset file input
      const fileInput = document.getElementById('file-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      // Invalidate manga cache
      queryClient.invalidateQueries({ queryKey: ['/api/manga'] });
    },
    onError: (error: Error) => {
      toast({
        title: "Upload Failed",
        description: error.message,
        variant: "destructive",
      });
      setUploadProgress(0);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !chapter || !files || files.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields and select images to upload.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append('chapterNumber', chapter);
    
    Array.from(files).forEach((file) => {
      formData.append('images', file);
    });

    uploadMutation.mutate(formData);
  };

  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (selectedFiles) {
      // Validate file types and sizes
      const validFiles = Array.from(selectedFiles).filter(file => {
        const isValidType = file.type.startsWith('image/');
        const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB
        
        if (!isValidType || !isValidSize) {
          toast({
            title: "Invalid File",
            description: `${file.name} is not a valid image or is too large (max 10MB)`,
            variant: "destructive",
          });
          return false;
        }
        return true;
      });

      if (validFiles.length > 0) {
        const dataTransfer = new DataTransfer();
        validFiles.forEach(file => dataTransfer.items.add(file));
        setFiles(dataTransfer.files);
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card border border-border">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Admin Panel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title" className="text-sm font-medium mb-2 block">
                  Manga Title
                </Label>
                <Input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter manga title"
                  className="w-full"
                  data-testid="input-manga-title"
                />
              </div>

              <div>
                <Label htmlFor="chapter" className="text-sm font-medium mb-2 block">
                  Chapter Number
                </Label>
                <Input
                  id="chapter"
                  type="number"
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  placeholder="1"
                  min="1"
                  className="w-full"
                  data-testid="input-chapter-number"
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Chapter Images</Label>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                    isDragOver
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary"
                  }`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => document.getElementById('file-upload')?.click()}
                  data-testid="dropzone-images"
                >
                  <CloudUpload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-2">
                    Drop files here or click to upload
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports: JPG, PNG, WebP (Max 10MB each)
                  </p>
                  {files && (
                    <p className="text-sm text-primary mt-2" data-testid="text-selected-files">
                      {files.length} file{files.length !== 1 ? 's' : ''} selected
                    </p>
                  )}
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleFileSelect(e.target.files)}
                    className="hidden"
                    data-testid="input-file-upload"
                  />
                </div>
              </div>

              {uploadMutation.isPending && (
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Uploading...</span>
                      <span className="text-sm" data-testid="text-upload-progress">
                        {uploadProgress}%
                      </span>
                    </div>
                    <Progress value={uploadProgress} className="w-full" />
                  </CardContent>
                </Card>
              )}

              <Button
                type="submit"
                disabled={uploadMutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3"
                data-testid="button-upload-chapter"
              >
                {uploadMutation.isPending ? "Uploading..." : "Upload Chapter"}
              </Button>
            </form>

            {/* Recent Uploads Section */}
            <div className="mt-12">
              <h2 className="text-xl font-semibold mb-4">Recent Uploads</h2>
              <div className="space-y-3">
                <Card>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <div className="font-medium text-muted-foreground">
                        No recent uploads yet
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Upload your first chapter to see it here
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
