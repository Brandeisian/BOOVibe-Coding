import Hero from "./Hero";
import EventsCalendar from "./EventsCalendar";
import GetInvolved from "./GetInvolved";
import Resources from "./Resources";
import CommunityHighlights from "./CommunityHighlights";
import Footer from "./Footer";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Hero />
      <EventsCalendar />
      <GetInvolved />
      <Resources />
      <CommunityHighlights />
      <Footer />
    </div>
  );
}