import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText } from "lucide-react";

const Blogs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Blogs</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Technical articles, tutorials, and insights on cybersecurity and technology
            </p>
          </div>

          {/* Blog Section */}
          <section className="mb-12">
            <div className="max-w-2xl mx-auto text-center">
              <div className="border-gradient p-12">
                <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-10 h-10 text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Selected Blogs</h2>
                <p className="text-muted-foreground mb-8">
                  Check out my technical blog posts on Dev.to covering cybersecurity, cloud computing, 
                  ethical hacking, and emerging technologies.
                </p>
                <Button variant="hero" size="lg" asChild>
                  <a href="https://dev.to/attaullahshafiq10" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-5 h-5" />
                    See all blogs on Dev.to
                  </a>
                </Button>
              </div>
            </div>
          </section>
        </div>

        <CollaborationCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;
