import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import MangaCard from "@/components/manga-card";
import type { Manga } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  
  const { data: mangaList, isLoading } = useQuery<Manga[]>({
    queryKey: ['/api/manga'],
  });

  const stats = [
    { label: "Total Reads", value: "50K+" },
    { label: "Active Series", value: "120+" },
    { label: "Community Members", value: "2.5K+" },
  ];

  const handleReadManga = (manga: Manga) => {
    setLocation(`/manga/${encodeURIComponent(manga.title)}/1`);
  };

  return (
    <div className="flex-1">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              Welcome to ArtVerse
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Discover, read, and share amazing manga with our vibrant art community.
              Join thousands of artists and manga enthusiasts from around the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
                data-testid="button-start-reading"
              >
                Start Reading
              </Button>
              <Button 
                variant="outline" 
                className="border-border hover:bg-accent text-foreground px-8 py-3"
                data-testid="button-join-community"
              >
                Join Community
              </Button>
            </div>
          </div>

          {/* Featured Manga Grid */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Featured Manga</h2>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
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
                  <MangaCard
                    key={manga.id}
                    manga={manga}
                    onRead={() => handleReadManga(manga)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No manga available yet. Check back soon!</p>
              </div>
            )}
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 bg-card border border-border">
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
