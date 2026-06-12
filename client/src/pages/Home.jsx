import Hero from "../components/Hero";
import FeaturedHotels from "../components/FeaturedHotels";
import BookingSteps from "../components/BookingSteps";
import Rooms from "../components/Rooms";
import Testimonials from "../components/Testimonials";
import ContactPopup from "../components/ContactPopup";

export default function HomePage() {
  return (
    <main>
        <ContactPopup />
      <Hero />
      <FeaturedHotels />
      <BookingSteps />
      <Rooms />
      <Testimonials />
    </main>
  );
}
