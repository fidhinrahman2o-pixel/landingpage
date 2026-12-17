import Footer from "../src/components/Footer";
import HomeCarousel from "../src/components/HomeCarousel";
import HighlightsSection from "../src/components/home/HighlightsSection";
import HomeContactSection from "../src/components/home/HomeContactSection";
import VisitSection from "../src/components/home/VisitSection";
import WelcomeSection from "../src/components/home/WelcomeSection";
import Navbar from "../src/components/Navbar";
import ProductCarousel from "../src/components/ProductCarousel";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#fffaf2] text-[#42271c]">
      <Navbar />
      <HomeCarousel />
      <WelcomeSection />
      <ProductCarousel />
      <HighlightsSection />
      <HomeContactSection />
      <VisitSection />
      <Footer />
    </main>
  );
}