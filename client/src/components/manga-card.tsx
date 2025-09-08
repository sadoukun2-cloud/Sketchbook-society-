import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import type { Manga } from "@shared/schema";

interface MangaCardProps {
  manga: Manga;
  onRead: () => void;
}

export default function MangaCard({ manga, onRead }: MangaCardProps) {
  return (
    <Card className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all hover:scale-105">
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
            onClick={onRead}
            className="text-primary hover:text-primary/80 text-sm font-medium p-0"
            data-testid={`button-read-manga-${manga.id}`}
          >
            Read Now <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
