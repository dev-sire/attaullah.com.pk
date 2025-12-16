import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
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
    <section id="about" className="py-20 relative" ref={sectionRef}>
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-drift" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-3xl md:text-4xl font-bold mb-8 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="gradient-text">Allow me to introduce myself</span>
          </h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p className={`text-lg transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Hello there! I'm <span className="text-primary font-semibold">Hafiz Muhammad Attaullah</span>, and I'm passionate about leveraging technology for a secure and connected world. I hold a Bachelor's (Hons) degree in Telecommunication Engineering and an MS in Telecommunication Systems Engineering, specializing in Cybersecurity, from NED University of Engineering and Technology, Pakistan, and doing PhD in Computing (Cybersecurity) from MMU Malaysia.
            </p>
            
            <p className={`text-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              I am the proud founder of <span className="text-primary">NanoTechx Private Limited</span>, a cybersecurity startup with four innovative infosec products, funded by Ignite and HEC. Currently, I serve as a Lecturer of Cybersecurity at the Department of Computer Science, Mohammad Ali Jinnah University (MAJU), Karachi, Pakistan. I also bring valuable experience as a Cloud Security Engineer with multinational companies.
            </p>
            
            <p className={`text-lg transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              My journey includes being the <span className="text-primary">Regional/Country Champion of the Microsoft Imagine Cup</span> and winning numerous international competitions. As a Subject Matter Expert (SME) and Community Expert for Microsoft, AWS, Cisco, and Certiprof, I am dedicated to sharing knowledge and expertise in cybersecurity, NB-IoT, Next Generation Networks, and Machine Learning for security applications.
            </p>
            
            <p className={`text-lg transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Recently, I achieved <span className="text-primary">MVP status</span>, adding to my list of accolades. I've delivered and organized over 40 training sessions and initiated impactful projects like Cisco Community Pakistan, MLSA, and IEEE, reaching over <span className="text-primary font-semibold">29,000 individuals worldwide</span>. My goal is to continue driving innovation, empowering communities, and making a positive impact through technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
