import { useState, useEffect } from "react";
import { Linkedin, Facebook, Instagram, Github, Twitter, Youtube, ExternalLink, Mail, Phone, MapPin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/attaullahshafiq10/", label: "LinkedIn" },
  { icon: Facebook, href: "https://facebook.com/iamAttaullah10/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/iamAttaullah10/", label: "Instagram" },
  { icon: Github, href: "https://github.com/attaullahshafiq10", label: "GitHub" },
  { icon: Twitter, href: "http://twitter.com/iamAttaullah10/", label: "Twitter" },
  { icon: Youtube, href: "https://www.youtube.com/c/HafizMuhammadAttaullah", label: "YouTube" },
  { icon: ExternalLink, href: "https://linktr.ee/hmattaullah", label: "Linktree" },
];

const roles = [
  "Microsoft MVP",
  "Cyber Magician",
  "Researcher",
  "Programmer",
  "Microsoft MCT",
];

const HeroSection = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-drift animate-breathe" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-drift-slow animate-breathe" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-drift" />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Image */}
          <div className="relative animate-fade-in">
            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-primary/30 glow-strong">
              <img
                src="https://attaullah.com.pk/wp-content/uploads/2024/04/344799499_253666587053652_148762976866930097_n.jpg"
                alt="HM Attaullah - Cybersecurity Expert"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 gradient-primary rounded-full flex items-center justify-center shrink-0 animate-float">
              <span className="text-2xl">🛡️</span>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left flex-1">
            <div className="animate-fade-in animation-delay-100">
              <span className="text-primary font-display text-sm tracking-wider">@HMAttaullah</span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-2 mb-4">
                <span className="text-foreground">Hafiz Muhammad </span>
                <span className="gradient-text">Attaullah</span>
              </h1>
            </div>

            {/* Animated typing roles */}
            <div className="animate-fade-in animation-delay-200 mb-6 h-8 md:h-10">
              <p className="text-lg md:text-xl text-muted-foreground font-display">
                I'm{" "}
                <span className="text-primary font-semibold">
                  {displayText}
                  <span className="animate-pulse ml-0.5">|</span>
                </span>
              </p>
            </div>

            {/* Credentials */}
            <div className="animate-fade-in animation-delay-300 space-y-3 mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                <span className="text-primary">OSCP, SMIEEE, CISM</span>
              </h2>
              
              <div className="space-y-2 text-muted-foreground">
                <p>Offensive Security Head, <a href="http://www.nanotechx.org/" className="text-primary hover:underline">NanoTechx Inc.</a></p>
                <p>Cyber Security Researcher, MMU Malaysia</p>
                <p>Cyber Security MVP and MCT at Microsoft</p>
                <p>Section Secretary, <a href="https://www.computer.org/" className="text-primary hover:underline">IEEE Computer Society</a></p>
                <p>Country Lead/Manager, <a href="http://ciscocommunity.pk/" className="text-primary hover:underline">Cisco Community Pakistan</a></p>
                <p>Advisor & Member of Global <a href="http://netacad.com/" className="text-primary hover:underline">Cisco Netacad</a> Advisory Board</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 shrink-0 text-primary" />
                  <span>Karachi, Pakistan</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 shrink-0 text-primary" />
                  <span>+92 316 311 6336</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 items-center lg:items-start">
                <a href="mailto:attaullah@ieee.org" className="flex items-center gap-2 text-primary hover:underline">
                  <Mail className="w-4 h-4 shrink-0" />
                  attaullah@ieee.org
                </a>
                <a href="mailto:attaullahshafiq10@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />
                  attaullahshafiq10@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="animate-fade-in animation-delay-400 flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 shrink-0 rounded-full border border-border bg-card/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:glow transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="animate-fade-in animation-delay-500">
              <Button variant="hero" size="lg" asChild>
                <a href="https://attaullah.com.pk/cv/" target="_blank" rel="noopener noreferrer">
                  <Download className="w-5 h-5 shrink-0" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;