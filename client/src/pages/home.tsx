import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Calendar } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();

  const stats = [
    { label: "3,000+ active followers and growing", value: "3K+" },
    { label: "70+ artists uniting", value: "70+" },
    { label: "30+ events organized and planning on more", value: "30+" },
  ];

  const handleStartReading = () => {
    setLocation('/library');
  };

  const handleViewEvents = () => {
    setLocation('/events');
  };

  return (
    <div className="flex-1">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-t from-primary to-primary/95 bg-clip-text text-transparent">
              Sketchbook Society
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Welcome to Sketchbook Society - where ideas take shape. Join now with artists all over the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleStartReading}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 flex items-center space-x-2"
                data-testid="button-start-reading"
              >
                <Play className="h-4 w-4" />
                <span>Start Reading Our Manga</span>
              </Button>
              <Button 
                onClick={handleViewEvents}
                variant="outline" 
                className="border-border hover:bg-accent text-foreground px-8 py-3 flex items-center space-x-2"
                data-testid="button-events"
              >
                <Calendar className="h-4 w-4" />
                <span>Explore Events</span>
              </Button>
            </div>
          </div>


          {/* Community Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 bg-card border border-border">
                <CardContent className="pt-0">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm" data-testid={`text-stat-label-${index}`}>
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
