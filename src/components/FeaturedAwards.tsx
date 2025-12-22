import { useEffect, useRef, useState } from "react";
import { Trophy, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const featuredAwards = [
  "National and Regional Winner of Microsoft Imagine Cup",
  "Speaker at Global 5G Conference",
  "Best startup idea Award in Infosec category at Research & Technology Showcase 2022",
  "Cisco NetAcad Most Active Global Instructor – 2021-22",
  "Microsoft Innovative Educator Expert",
];

const FeaturedAwards = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 relative">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-drift-slow" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-2xl md:text-3xl font-bold mb-8 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="gradient-text">Notable Achievements</span>
          </h2>
          
          <div className="grid gap-4">
            {featuredAwards.map((award, index) => (
              <div 
                key={index}
                className={`border border-border/50 bg-card/30 rounded-lg p-4 hover:border-primary/30 hover:bg-card/50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-foreground/90 font-medium">{award}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className={`mt-8 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Link 
              to="/awards" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors story-link"
            >
              View all awards
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAwards;