import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { BookOpen, FileText, Presentation } from "lucide-react";

const journalPapers = [
  {
    id: "J7",
    authors: "Attaullah, Hafiz Muhammad, Inam Ullah Khan, Thabit Mehmood Thabit, Muhammad Mansoor Alam, and Mazliham Mohd Su'ud.",
    title: "From Tele",
    journal: "Journal of Computational and Cognitive Engineering (2025)",
    index: "Scopus Indexed, Q1",
  },
  {
    id: "J6",
    authors: "A. Adnan, M. T. Rizwan, H. M. Attaullah, S. Basheer, and M. T. Quasim",
    title: "Deep Architectural Classification of Dental Pathologies Using Orthopantomogram Imaging",
    journal: "Comput. Mater. Contin., vol. 85, no. 3, pp. 5073–5091, 2025",
    index: "Scopus Indexed, IF:1.7",
  },
  {
    id: "J5",
    authors: "Attaullah, Hafiz Muhammad, Muhammad Harris, Inam Ullah Khan, Muhammad Mansoor Alam, and Mazliham Mohd Su'ud.",
    title: "Comparative Analysis of ML-Based Intrusion Detection System for Cyber-Physical UAV System",
    journal: "Journal of Computational and Cognitive Engineering (2025)",
    index: "Scopus Indexed, Q1",
  },
  {
    id: "J4",
    authors: "Nabi, F., Zhou, X., Iftikhar, U., & Attaullah, H. M. (2024)",
    title: "A Case Study of Cyber Subversion Attack based Design Flaw in Service Oriented Component Application Logic",
    journal: "Journal of Cyber Security Technology, 8(3), 204-228",
    index: "Scopus Indexed, Q1",
  },
  {
    id: "J3",
    authors: "Attaullah, H. M., Rahat Ali Khan, and Shaheryar Mughal.",
    title: "Cyber security for Industrial Control System–A Survey",
    journal: "iKSP Journal of Emerging Trends in Basic and Applied Sciences 1.1 (2021): 15-21",
    index: "",
  },
  {
    id: "J2",
    authors: "Iftikhar, U., Attaullah, H. M., Khan, I. U.",
    title: "Cryptographically Secure Digital Certificates on a Distributed Ledger",
    journal: "Indonesian Journal of Electrical Engineering and Computer Science",
    index: "Scopus Indexed",
  },
  {
    id: "J1",
    authors: "Attaullah, Hafiz Muhammad, and Iftikhar Ahmed Javed.",
    title: "Wireless Robotic car control through human interface using eye movement",
    journal: "Interdisciplinary Journal of Applied and Basic Subjects 1.9 (2021): 1-6",
    index: "",
  },
];

const book = {
  title: "Nano Hacker Handbook Learn How to Hack: A Practical Guide",
  publisher: "AMAZON",
  link: "https://www.amazon.com/Nano-Hacker-Handbook-Learn-Practical-ebook/dp/B09ZTQ3DLH",
};

const conferenceProceedings = [
  {
    id: "C1",
    authors: "Rehman, F.U., Attaullah, H.M., Ahmed, F. and Ali, S., 2023.",
    title: "Data Defense: Examining Fintech's Security and Privacy Strategies",
    venue: "Engineering Proceedings, 32(1), p.3",
    index: "Scopus Indexed",
  },
  {
    id: "C2",
    authors: "Attaullah, H. M., Memon, S., Erkan, O. F., & Khawar, R. (2024, January).",
    title: "IoT Based Systems and Services: Recent Security Concerns and Feasible Solutions",
    venue: "2024 IEEE 1st Karachi Section Humanitarian Technology Conference (KHI-HTC) (pp. 1-6). IEEE",
    index: "Scopus Indexed",
  },
  {
    id: "C3",
    authors: "Narejo, I. H., Matloob, M. J., Attaullah, H. M., & Khawar, R. (2024, January).",
    title: "Designing and Evaluating a Mobile Social Robot as an Intervention Tool for Autism Spectrum Disorder",
    venue: "2024 IEEE 1st Karachi Section Humanitarian Technology Conference (KHI-HTC) (pp. 1-5). IEEE",
    index: "Scopus Indexed",
  },
  {
    id: "C4",
    authors: "Syed, M. S., Attaullah, H. M., Ali, S., & Aslam, M. I. (2023).",
    title: "Wireless Communications beyond Antennas: The Role of Reconfigurable Intelligent Surfaces",
    venue: "Engineering Proceedings, 32(1), 10",
    index: "Scopus Indexed",
  },
  {
    id: "C5",
    authors: "Rashid, H., Iftikhar, U., Attaullah, H.M.",
    title: "Deep Learning with Image and Signal Processing in Drone Operations",
    venue: "2nd International Conference on Emerging Trends & Innovation (2nd ICETI)",
    index: "Scopus Indexed",
  },
  {
    id: "C6",
    authors: "Iftikhar, U., Rashid, H., Attaullah, H.M.",
    title: "Future Emerging Challenges and Innovations in Next Gen-Cybersecurity and Information Systems Security",
    venue: "2nd International Conference on Emerging Trends & Innovation (2nd ICETI)",
    index: "Scopus Indexed",
  },
  {
    id: "C7",
    authors: "Kumbhar, M., F., Ghosh, S., Attaullah, H.M.",
    title: "Machine Learning Algorithms for Computer Vision in Robotics",
    venue: "2nd International Conference on Emerging Trends & Innovation (2nd ICETI)",
    index: "Scopus Indexed",
  },
  {
    id: "C8",
    authors: "Qureshi, S., Attaullah, H.M., Ashraf, A., Laraib, R.",
    title: "Adaptive Strategies to Mitigate DDoS Attacks in IoT-Devices through a Moving Target Defense approach in SDN",
    venue: "2nd International Conference on Recent Advances in Computing, AI & Data Science – 2024 (CAIDS-2024)",
    index: "",
  },
];

const Publications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Publications</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Research contributions in cybersecurity, IoT security, machine learning, and emerging technologies
            </p>
          </div>

          {/* Journal Papers */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">International Journal Papers</h2>
            </div>

            <div className="space-y-4">
              {journalPapers.map((paper) => (
                <div key={paper.id} className="border-gradient p-6 hover:glow transition-all duration-300">
                  <div className="flex gap-4">
                    <span className="text-primary font-display font-bold shrink-0">{paper.id}.</span>
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">{paper.authors}</p>
                      <h3 className="text-foreground font-semibold mb-1">"{paper.title}"</h3>
                      <p className="text-muted-foreground text-sm">{paper.journal}</p>
                      {paper.index && (
                        <span className="inline-block mt-2 text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                          {paper.index}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Book */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">International Book</h2>
            </div>

            <div className="border-gradient p-6 hover:glow transition-all duration-300">
              <h3 className="text-foreground font-semibold mb-2">{book.title}</h3>
              <p className="text-muted-foreground text-sm mb-3">Publisher: {book.publisher}</p>
              <a 
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline text-sm"
              >
                View on Amazon →
              </a>
            </div>
          </section>

          {/* Conference Proceedings */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Presentation className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Conference Proceedings</h2>
            </div>

            <div className="space-y-4">
              {conferenceProceedings.map((paper) => (
                <div key={paper.id} className="border-gradient p-6 hover:glow transition-all duration-300">
                  <div className="flex gap-4">
                    <span className="text-primary font-display font-bold shrink-0">{paper.id}.</span>
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">{paper.authors}</p>
                      <h3 className="text-foreground font-semibold mb-1">"{paper.title}"</h3>
                      <p className="text-muted-foreground text-sm">{paper.venue}</p>
                      {paper.index && (
                        <span className="inline-block mt-2 text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                          {paper.index}
                        </span>
                      )}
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

export default Publications;
