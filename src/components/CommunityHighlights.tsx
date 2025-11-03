import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rachel Levine",
    role: "Senior, Biology",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel",
    quote: "BOO has been my home away from home at Brandeis. The community is warm, welcoming, and has helped me grow both spiritually and socially."
  },
  {
    name: "Michael Schwartz",
    role: "Junior, Computer Science",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    quote: "The learning opportunities and daily minyan have been incredible. I've made lifelong friends and deepened my connection to Judaism."
  },
  {
    name: "Leah Friedman",
    role: "Sophomore, Psychology",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leah",
    quote: "From Shabbat dinners to chesed projects, BOO offers so many ways to get involved. The leadership is supportive and inspiring."
  }
];

const highlights = [
  {
    title: "Weekly Shabbat Dinners",
    description: "Over 50 students gather each week for meaningful meals and community bonding",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80"
  },
  {
    title: "Community Learning",
    description: "Multiple weekly shiurim covering Gemara, Halacha, and contemporary Jewish thought",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80"
  },
  {
    title: "Chesed Initiatives",
    description: "Monthly volunteer projects serving the greater Waltham community",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80"
  }
];

export default function CommunityHighlights() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Community Highlights</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what makes our community special
          </p>
        </div>
        
        {/* Recent Activities */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {highlights.map((highlight, index) => (
            <Card key={index} className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src={highlight.image} 
                  alt={highlight.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">{highlight.title}</h3>
                <p className="text-gray-600">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Testimonials */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-10 text-gray-900">What Our Members Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-white">
                <CardContent className="p-6">
                  <Quote className="w-10 h-10 text-blue-600 mb-4 opacity-50" />
                  <p className="text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12 border-2 border-blue-200">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}