import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { Camera } from "lucide-react";

const galleryItems = [
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/337143687_699101368636957_5564717990309103037_n-300x225.jpg",
    caption: "Recent visit at National Cyber Security Auditing and Evaluation Lab (NCSAEL), Military College of Signals (MCS), (NUST), Islamabad",
  },
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/365559207_18175074244303010_5642638574754311211_n-287x300.jpg",
    caption: "Receiving token of appreciation from CEO Ignite - NTF and CEO, PSEB and Member IT, Ministry of IT and Telecom Pakistan",
  },
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/368215766_3492342631010517_5361935080460582904_n-1-300x225.jpg",
    caption: "Imagine Cup memories",
  },
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/398294709_3540169099561203_5025266264825884220_n-1024x682.jpg",
    caption: "Delivering a keynote (practical) talk at MiTE University, Karachi",
  },
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/IMG_5365-1-1024x1024.jpg",
    caption: "Participated as Special Guest at MCT Annual Meetup - Karachi",
  },
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/WhatsApp-Image-2024-04-03-at-22.46.02_fc184a71.jpg",
    caption: "Received appreciation from Cisco Netacad for my participation as a 2023-2024 Cisco Networking Academy Advisory Board member",
  },
  {
    image: "https://attaullah.com.pk/wp-content/uploads/2024/04/WhatsApp-Image-2024-04-03-at-22.24.40_8e30d026-214x300.jpg",
    caption: "Young Researcher Certificate at the 1st International Conference on Emerging Trends & Innovation (ICETI)",
  },
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Professional Gallery</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of memorable moments from conferences, workshops, and professional events
            </p>
          </div>

          {/* Gallery Grid */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Camera className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">My Collection</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item, index) => (
                <div 
                  key={index} 
                  className="border-gradient overflow-hidden group"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                      {item.caption}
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

export default Gallery;
