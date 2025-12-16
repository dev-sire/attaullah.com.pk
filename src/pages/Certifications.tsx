import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { Shield, Award } from "lucide-react";

const industrialCertifications = [
  { name: "Microsoft Certified: Cybersecurity Architect Expert", category: "Microsoft" },
  { name: "Offensive Security Certified Professional (OSCP)", category: "Offensive Security" },
  { name: "Microsoft Certified: Azure Security Engineer Associate", category: "Microsoft" },
  { name: "Microsoft Certified: Azure Administrator Associate", category: "Microsoft" },
  { name: "Microsoft Certified: Azure Fundamentals", category: "Microsoft" },
  { name: "Microsoft Certified: Azure AI Fundamentals", category: "Microsoft" },
  { name: "Cisco Certified Network Associate (CCNA)", category: "Cisco" },
  { name: "Multicloud Network Associate", category: "Aviatrix" },
  { name: "Associate Cloud Engineer Certification", category: "Google Cloud" },
  { name: "IBM Cybersecurity Analyst Professional", category: "IBM" },
  { name: "Google IT Support Certificate", category: "Google" },
  { name: "CCAI (Cisco Certified Academy Instructor)", category: "Cisco" },
];

const professionalCourses = [
  { name: "Associate Cloud Engineer Certification", provider: "Google Cloud" },
  { name: "IBM Cybersecurity Analyst Professional", provider: "IBM" },
  { name: "Google IT Support Certificate", provider: "Google" },
  { name: "CCAI", provider: "Cisco" },
  { name: "Google Cybersecurity Professional Certificate", provider: "Google" },
];

const Certifications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Certifications</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Industry-recognized certifications validating expertise in cybersecurity, cloud, and networking
            </p>
          </div>

          {/* Industrial Certifications */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Industrial Certifications</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industrialCertifications.map((cert, index) => (
                <div 
                  key={index} 
                  className="border-gradient p-6 hover:glow transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {cert.name}
                      </h3>
                      <span className="text-sm text-muted-foreground">{cert.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Courses */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Professional Courses</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {professionalCourses.map((course, index) => (
                <div 
                  key={index} 
                  className="border-gradient p-6 hover:glow transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0 group-hover:bg-secondary/30 transition-colors">
                      <Award className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-secondary transition-colors">
                        {course.name}
                      </h3>
                      <span className="text-sm text-muted-foreground">{course.provider}</span>
                    </div>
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

export default Certifications;
