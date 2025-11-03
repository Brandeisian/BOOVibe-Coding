import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Sparkles } from "lucide-react";

const opportunities = [
  {
    icon: Heart,
    title: "Chesed Opportunities",
    description: "Make a difference through community service, visiting the elderly, and supporting those in need",
    color: "bg-rose-50 border-rose-200",
    iconColor: "text-rose-600",
    buttonColor: "bg-rose-600 hover:bg-rose-700"
  },
  {
    icon: Users,
    title: "Leadership Positions",
    description: "Join the BOO board and help shape our community's future through event planning and outreach",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
    buttonColor: "bg-blue-600 hover:bg-blue-700"
  },
  {
    icon: BookOpen,
    title: "Learning Programs",
    description: "Deepen your Torah knowledge through shiurim, chavrutas, and weekly study sessions",
    color: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-600",
    buttonColor: "bg-amber-600 hover:bg-amber-700"
  },
  {
    icon: Sparkles,
    title: "Community Initiatives",
    description: "Participate in Shabbat hospitality, holiday programming, and social events that bring us together",
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
    buttonColor: "bg-purple-600 hover:bg-purple-700"
  }
];

export default function GetInvolved() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Get Involved</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            There are many ways to be part of our vibrant Orthodox community
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon;
            return (
              <Card key={index} className={`${opportunity.color} border-2 hover:shadow-xl transition-all duration-300`}>
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl ${opportunity.color} flex items-center justify-center mb-4 border-2`}>
                    <Icon className={`w-7 h-7 ${opportunity.iconColor}`} />
                  </div>
                  <CardTitle className="text-2xl mb-2">{opportunity.title}</CardTitle>
                  <CardDescription className="text-base text-gray-700">
                    {opportunity.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className={`w-full ${opportunity.buttonColor} text-white font-semibold`}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}