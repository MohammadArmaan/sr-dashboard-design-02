import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Plus } from "lucide-react";

const events = [
  { id: 1, name: "Corporate Annual Gala", date: "2024-03-15", time: "18:00", venue: "Grand Hotel", attendees: 200, status: "confirmed" },
  { id: 2, name: "Wedding Reception", date: "2024-03-20", time: "16:00", venue: "Garden Resort", attendees: 150, status: "planning" },
  { id: 3, name: "Birthday Celebration", date: "2024-03-25", time: "14:00", venue: "Private Villa", attendees: 50, status: "confirmed" },
];

export default function EventManagement() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Event Management</h2>
          <p className="text-muted-foreground">Plan and manage all your events</p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          Create Event
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Card key={event.id} className="bg-gradient-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-lg">{event.name}</span>
                <Badge variant={event.status === "confirmed" ? "default" : "secondary"}>
                  {event.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                {event.date}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="mr-2 h-4 w-4" />
                {event.time}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4" />
                {event.venue}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="mr-2 h-4 w-4" />
                {event.attendees} attendees
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}