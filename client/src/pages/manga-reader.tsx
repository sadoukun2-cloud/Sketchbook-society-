import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";

interface ChapterData {
  title: string;
  chapterNumber: number;
  images: string[];
  totalPages: number;
}

export default function MangaReader() {
  const [, params] = useRoute("/manga/:title/:chapter");
  const [, setLocation] = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  
  const { title, chapter } = params || {};
  
  const { data: chapterData, isLoading, error } = useQuery<ChapterData>({
    queryKey: ['/api/manga', title, chapter],
    enabled: !!(title && chapter),
  });

  if (!title || !chapter) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Invalid manga or chapter</p>
      </div>
    );
  }

  const handleClose = () => {
    setLocation("/");
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (chapterData && currentPage < chapterData.images.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousChapter = () => {
    const prevChapter = parseInt(chapter) - 1;
    if (prevChapter > 0) {
      setCurrentPage(0);
      setLocation(`/manga/${title}/${prevChapter}`);
    }
  };

  const handleNextChapter = () => {
    const nextChapter = parseInt(chapter) + 1;
    setCurrentPage(0);
    setLocation(`/manga/${title}/${nextChapter}`);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading chapter...</div>
      </div>
    );
  }

  if (error || !chapterData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Card>
          <CardContent className="p-6">
            <p className="text-destructive mb-4">Chapter not found or failed to load</p>
            <Button onClick={handleClose} variant="outline" data-testid="button-back-home">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (chapterData.images.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Card>
          <CardContent className="p-6">
            <p className="text-muted-foreground mb-4">No images found for this chapter</p>
            <Button onClick={handleClose} variant="outline" data-testid="button-back-home">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Reader Header */}
        <Card className="mb-6">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <h1 className="text-xl font-semibold" data-testid="text-manga-title">
                {decodeURIComponent(title)}
              </h1>
              <p className="text-muted-foreground" data-testid="text-chapter-info">
                Chapter {chapter}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              data-testid="button-close-reader"
            >
              <X className="h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Chapter Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={handlePreviousChapter}
            variant="secondary"
            className="flex items-center space-x-2"
            data-testid="button-previous-chapter"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </Button>

          <div className="text-center">
            <span className="text-sm text-muted-foreground">Page </span>
            <span data-testid="text-current-page">{currentPage + 1}</span>
            <span className="text-sm text-muted-foreground"> of </span>
            <span data-testid="text-total-pages">{chapterData.images.length}</span>
          </div>

          <Button
            onClick={handleNextChapter}
            variant="secondary"
            className="flex items-center space-x-2"
            data-testid="button-next-chapter"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Manga Page Display */}
        <div className="text-center mb-8">
          <img
            src={chapterData.images[currentPage]}
            alt={`Page ${currentPage + 1}`}
            className="max-w-full h-auto mx-auto rounded-lg shadow-lg"
            data-testid={`img-manga-page-${currentPage}`}
            onError={(e) => {
              console.error('Image failed to load:', chapterData.images[currentPage]);
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x600?text=Image+Not+Found';
            }}
          />
        </div>

        {/* Page Navigation */}
        <div className="flex items-center justify-center space-x-4">
          <Button
            onClick={handlePreviousPage}
            disabled={currentPage === 0}
            variant="secondary"
            size="icon"
            className="p-3 rounded-full"
            data-testid="button-previous-page"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            onClick={handleNextPage}
            disabled={currentPage >= chapterData.images.length - 1}
            variant="secondary"
            size="icon"
            className="p-3 rounded-full"
            data-testid="button-next-page"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
