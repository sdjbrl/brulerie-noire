import ReservationProvider from "@/components/ReservationProvider";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import FeaturesSection from "@/components/FeaturesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <ReservationProvider />
      <main>
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
