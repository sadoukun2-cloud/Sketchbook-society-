import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

export default function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Digital Art Workshop",
      date: "2024-01-15",
      time: "2:00 PM - 4:00 PM",
      location: "Online",
      attendees: 45,
      type: "Workshop",
      description: "Learn advanced digital painting techniques with industry professionals.",
    },
    {
      id: 2,
      title: "Manga Drawing Competition",
      date: "2024-01-22",
      time: "10:00 AM - 6:00 PM",
      location: "Community Center",
      attendees: 120,
      type: "Competition",
      description: "Show off your manga drawing skills and compete for amazing prizes.",
    },
    {
      id: 3,
      title: "Character Design Masterclass",
      date: "2024-01-29",
      time: "1:00 PM - 3:00 PM",
      location: "Online",
      attendees: 80,
      type: "Masterclass",
      description: "Master the art of creating memorable characters with professional tips.",
    },
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Sketchbook Society Launch Event",
      date: "2023-12-10",
      attendees: 200,
      type: "Launch",
      description: "The official launch of our creative community.",
    },
    {
      id: 5,
      title: "Winter Art Showcase",
      date: "2023-12-20",
      attendees: 150,
      type: "Showcase",
      description: "Members showcased their best winter-themed artwork.",
    },
  ];

  const getEventTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'workshop':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'competition':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'masterclass':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'launch':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'showcase':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 title-blue">
            Community Events
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join our exciting events and connect with fellow artists in the Sketchbook Society community.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="bg-card border border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg mb-2" data-testid={`text-event-title-${event.id}`}>
                        {event.title}
                      </CardTitle>
                      <Badge 
                        variant="secondary" 
                        className={getEventTypeColor(event.type)}
                        data-testid={`badge-event-type-${event.id}`}
                      >
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm" data-testid={`text-event-description-${event.id}`}>
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span data-testid={`text-event-date-${event.id}`}>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span data-testid={`text-event-time-${event.id}`}>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span data-testid={`text-event-location-${event.id}`}>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span data-testid={`text-event-attendees-${event.id}`}>{event.attendees} attending</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    data-testid={`button-join-event-${event.id}`}
                  >
                    Join Event
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <Card key={event.id} className="bg-card border border-border opacity-75">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg" data-testid={`text-past-event-title-${event.id}`}>
                      {event.title}
                    </CardTitle>
                    <Badge 
                      variant="outline" 
                      className={getEventTypeColor(event.type)}
                      data-testid={`badge-past-event-type-${event.id}`}
                    >
                      {event.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground text-sm" data-testid={`text-past-event-description-${event.id}`}>
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span data-testid={`text-past-event-date-${event.id}`}>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span data-testid={`text-past-event-attendees-${event.id}`}>{event.attendees} attended</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Want to Host an Event?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Have an idea for a community event? We'd love to help you organize it!
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="button-propose-event">
                Propose an Event
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}