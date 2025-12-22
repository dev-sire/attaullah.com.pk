import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedAwards from "@/components/FeaturedAwards";
import RecentNews from "@/components/RecentNews";
import CollaborationCTA from "@/components/CollaborationCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <HeroSection />
        <AboutSection />
        <FeaturedAwards />
        <RecentNews />
        <CollaborationCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;