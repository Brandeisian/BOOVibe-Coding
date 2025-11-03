import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, MapPin, Users } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Shabbat Dinner",
    date: "Friday, March 15",
    time: "7:00 PM",
    location: "Hillel",
    category: "Social",
    attendees: 45,
    description: "Join us for a warm Shabbat meal with the community"
  },
  {
    id: 2,
    title: "Gemara Shiur",
    date: "Sunday, March 17",
    time: "8:00 PM",
    location: "Shapiro Campus Center",
    category: "Learning",
    attendees: 12,
    description: "Weekly Gemara study session with Rabbi Cohen"
  },
  {
    id: 3,
    title: "Purim Celebration",
    date: "Monday, March 25",
    time: "6:30 PM",
    location: "Hillel",
    category: "Holiday",
    attendees: 80,
    description: "Megillah reading, seudah, and festivities"
  },
  {
    id: 4,
    title: "Chesed Volunteering",
    date: "Wednesday, March 20",
    time: "4:00 PM",
    location: "Local Food Bank",
    category: "Chesed",
    attendees: 15,
    description: "Community service at the Waltham food bank"
  },
  {
    id: 5,
    title: "Lunch & Learn",
    date: "Thursday, March 21",
    time: "12:30 PM",
    location: "Sherman Dining Hall",
    category: "Educational",
    attendees: 20,
    description: "Torah discussion over lunch"
  },
  {
    id: 6,
    title: "Havdalah & Melaveh Malka",
    date: "Saturday, March 16",
    time: "6:00 PM",
    location: "Hillel",
    category: "Social",
    attendees: 35,
    description: "End Shabbat together with music and refreshments"
  }
];

const categoryColors = {
  Social: "bg-purple-100 text-purple-800 border-purple-200",
  Learning: "bg-blue-100 text-blue-800 border-blue-200",
  Holiday: "bg-amber-100 text-amber-800 border-amber-200",
  Chesed: "bg-green-100 text-green-800 border-green-200",
  Educational: "bg-indigo-100 text-indigo-800 border-indigo-200"
};

export default function EventsCalendar() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Upcoming Events</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join us for learning, davening, social events, and chesed opportunities
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {events.map((event) => (
            <Card key={event.id} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 bg-white">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge className={`${categoryColors[event.category]} border`}>
                    {event.category}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="w-4 h-4 mr-1" />
                    {event.attendees}
                  </div>
                </div>
                <CardTitle className="text-xl">{event.title}</CardTitle>
                <CardDescription className="text-base">{event.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <CalendarIcon className="w-4 h-4 mr-2 text-blue-600" />
                    <span className="font-medium">{event.date}</span>
                    <span className="mx-2">•</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  RSVP
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Button variant="outline" size="lg" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
            View Full Calendar
          </Button>
        </div>
      </div>
    </section>
  );
}