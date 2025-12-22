import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const newsItems = [
  {
    date: "2024",
    content: "I'm honored to share that I've been recognized as a Microsoft Most Valuable Professional (MVP) in Cloud and Developer Security.",
    link: "https://lnkd.in/dZ_smbXv",
  },
  {
    date: "May 2024",
    content: "Recently had the privilege of sharing my insights on Cybersecurity and the role of Cisco Products at Dhoraji Association (Official).",
    link: "https://www.facebook.com/iamAttaullah10/posts/3667216463523132",
  },
  {
    date: "Feb 2024",
    content: "Happy to share, I was awarded the prestigious Young Researcher Award at the 1st International Conference on Emerging Trends & Innovation (ICETI), Islamabad, Pakistan.",
    link: "https://www.linkedin.com/posts/attaullahshafiq10_iceti-yr-activity-7166479779582406656-5GL2",
  },
  {
    date: "Feb 2024",
    content: "Delighted to share that I recently delivered a keynote at International Conference on Emerging Trends and Innovations (ICETI) on the topic of \"Fintech Security: Threats, Challenges & Best Practices for a Digital Age\".",
    link: "https://www.linkedin.com/posts/attaullahshafiq10_iceti-activity-7166470763137503232-01_1",
  },
  {
    date: "Feb 2024",
    content: "Honored to be a LinkedIn Top Network Security Voice.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7160516479065440257",
  },
  {
    date: "Jan 2024",
    content: "Proud to announce that I have renewed my Microsoft Certified: Azure Administrator Associate (AZ-104) certification and also renewed my Microsoft Certified Trainer (MCT) status for 2024!",
    link: "https://www.linkedin.com/posts/attaullahshafiq10_azure-microsoft-certification-activity-7155984233495183360-T11z",
  },
];

const RecentNews = () => {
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
    <section className="py-20 bg-card/30 relative" ref={sectionRef}>
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-drift-slow" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className={`text-3xl md:text-4xl font-bold mb-12 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="gradient-text">Recent News</span>
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-4">
          {newsItems.map((item, index) => (
            <div
              key={index}
              className={`border-gradient p-6 hover-lift group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
            >
              <div className="flex flex-col md:flex-row gap-4">
                <span className="text-primary font-display text-sm whitespace-nowrap">
                  [{item.date}]
                </span>
                <div className="flex-1">
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {item.content}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary text-sm mt-2 hover:underline"
                    >
                      Learn more <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentNews;