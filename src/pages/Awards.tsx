import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { Trophy } from "lucide-react";

const awards = [
  "National and Regional Winner of Microsoft Imagine Cup",
  "Speaker at Global 5G Conference",
  "Runner's Up at National Cybersecurity Hackathon by Ignite",
  "Best startup idea Award in Infosec category at Research and Technology Showcase 2022 at Expo Center",
  "Cisco NetAcad Most Active Global Instructor – 2021-22",
  "Finalist and Runner-up of 48-hours Hackathon called BuiltByHer 3.0 sponsored by UBL",
  "Pro Contributor of GitHub and Expert-Category at Kaggle (Open Source)",
  "Judge and Panelist at Hack n Build Hackathon organized by NUCES Fast Karachi – May, 2022",
  "Microsoft Innovative Educator Expert",
  "Best BS Thesis/FYP 2021 (First Position)",
  "Startup Nanotechx got selected for incubation at National Expansion Plan of NICs",
  "Startup Nanotechx got selected for incubation at National Incubation Center (Pakistan's Biggest Incubation Network)",
  "Premium Instructor at Udemy (published 2 courses)",
  "Got Bounty from HackerOne for multiple Critical, High, Medium level vulnerabilities",
  "Got swags for CloudSeekho 1, 2 and 3 from Google Cloud",
];

const Awards = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Awards & Recognition</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of achievements and recognitions in cybersecurity, technology, and community leadership
            </p>
          </div>

          {/* Awards List */}
          <section className="mb-12">
            <div className="max-w-4xl mx-auto space-y-4">
              {awards.map((award, index) => (
                <div 
                  key={index} 
                  className="border-gradient p-6 hover:glow transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 min-w-10 min-h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-foreground group-hover:text-primary transition-colors font-medium">
                      {award}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <CollaborationCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Awards;