import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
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
        <RecentNews />
        <CollaborationCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
