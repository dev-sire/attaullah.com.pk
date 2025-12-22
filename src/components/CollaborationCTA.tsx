import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const CollaborationCTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 gradient-primary opacity-10" />
      <div className="absolute -top-20 left-1/3 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-drift" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h3 className={`text-2xl md:text-3xl font-bold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Interested in a <span className="gradient-text">Collaboration?</span>
        </h3>
        <p className={`text-muted-foreground mb-8 max-w-lg mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          If you're interested in working with me, please get in touch using one of the methods. 
          Or feel free to just say hi. I like that too.
        </p>
        <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Button variant="hero" size="lg" asChild>
            <a href="https://calendly.com/attaullahshafiq10/15min" target="_blank" rel="noopener noreferrer">
              <Calendar className="w-5 h-5 shrink-0" />
              Schedule Appointment
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CollaborationCTA;