import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import type { Manga } from "@shared/schema";

export default function Library() {
  const [, setLocation] = useLocation();

  const { data: mangaList, isLoading } = useQuery<Manga[]>({
    queryKey: ['/api/manga'],
  });

  const handleReadManga = (manga: Manga) => {
    setLocation(`/manga/${encodeURIComponent(manga.title)}/1`);
  };

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 title-blue">
          Manga Library
        </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover and read amazing manga created by our talented community of artists.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <div className="w-full h-48 bg-muted"></div>
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded mb-4"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-3 bg-muted rounded w-20"></div>
                    <div className="h-3 bg-muted rounded w-16"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : mangaList && mangaList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mangaList.map((manga) => (
              <Card key={manga.id} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all hover:scale-105">
                {manga.coverImage && (
                  <img
                    src={manga.coverImage}
                    alt={`${manga.title} cover`}
                    className="w-full h-48 object-cover"
                    data-testid={`img-manga-cover-${manga.id}`}
                  />
                )}
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2" data-testid={`text-manga-title-${manga.id}`}>
                    {manga.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4" data-testid={`text-manga-description-${manga.id}`}>
                    {manga.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground" data-testid={`text-chapter-count-${manga.id}`}>
                      {manga.totalChapters} Chapters
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleReadManga(manga)}
                      className="text-primary hover:text-primary/80 text-sm font-medium p-0"
                      data-testid={`button-read-manga-${manga.id}`}
                    >
                      Read Now <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <CardTitle>No Manga Available</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  There are no manga available in the library yet. Check back soon or help us by contributing!
                </p>
                <Button onClick={() => setLocation('/admin')} data-testid="button-contribute">
                  Contribute Manga
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}