import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { GraduationCap, Briefcase, Users, Bug, School } from "lucide-react";

const academicQualifications = [
  {
    degree: "Doctor of Philosophy (PhD) in Computing (Cyber Security)",
    institution: "Multimedia University, Malaysia",
    year: "2025",
  },
  {
    degree: "MS (by research) in Telecommunication Systems Engineering and Cybersecurity",
    institution: "NED University of Engineering and Technology",
    year: "2024",
    details: "Thesis: Cyber Security Risk Assessment and Analysis for Narrowband Internet of Things (NB-IoT) Networks. Position: Got 2nd Position in the Batch.",
  },
  {
    degree: "Executive Education (Business LEAD Program)",
    institution: "Stanford University Graduate School of Business",
    year: "2024",
  },
  {
    degree: "Bachelors in Telecommunications Engineering",
    institution: "Faculty of Engineering and Technology",
    year: "2022",
    details: "Thesis: Exploiting UoS Web Server and Enterprise Network Vulnerabilities with Penetration Testing. 3rd position in overall class of 2021. Best Research Project Award (First Position).",
  },
];

const professionalExperience = [
  {
    title: "Offensive Security Head",
    company: "NanoTechx Inc.",
    period: "10/2021–Present",
    description: "Developed multiple innovative infosec products and won several competitions, heading the infosec department.",
  },
  {
    title: "Sr. Lecturer",
    company: "Mohammad Ali Jinnah University",
    period: "09/2023–Present",
    description: "Teaching Cybersecurity and Computing related courses to B.E, BS and MS students. Organizing workshops, conferences & managing FYPs/research projects.",
  },
  {
    title: "Principal Consultant Cybersecurity and Penetration Testing Engineer",
    company: "GreensFinTech Innovations (First Islamic FinTech Product)",
    period: "04/2022–04/2023",
    description: "Planning, implementing, managing security measures for protection of organization's data, systems, and networks.",
  },
  {
    title: "Associate SOC and NOC Engineer",
    company: "PERN Data Center (sRA/LA-POP, PERN2 HEC)",
    period: "01/2021–09/2021",
    description: "Security Operations and Network Operations Center management.",
  },
  {
    title: "Lead Instructor",
    company: "NAVTTC (Kamyab Jawan Programme)",
    period: "05/2021–02/2022",
    description: "Teaching cloud and cybersecurity course under M/o Federal Education and Professional Training.",
  },
];

const volunteerWork = [
  {
    title: "Member/Advisor, Cisco Netacad Advisory Board",
    period: "10/2022–Present",
    description: "Working as Advisor, closely with CSR Consultant/BDM Cisco NetAcad in Middle East Region.",
  },
  {
    title: "Community Manager/Country Lead at Cisco Community Pakistan (CCP)",
    period: "10/2022–Present",
    description: "Managing and growing the community for Cisco users, members and partners in Pakistan.",
  },
  {
    title: "Secretary, IEEE Computer Society - Karachi Chapter",
    period: "06/2023–Present",
  },
  {
    title: "AWS Community Builder & Organizer for Pakistan",
    period: "02/2021–01/2022",
  },
  {
    title: "Faculty Advisor/Mentor, Microsoft Learn Student Ambassadors",
    period: "12/2023–Present",
  },
];

const freelanceServices = [
  {
    title: "Bug Hunter, HackerOne/BugCrowd",
    period: "01/2021–Present",
    description: "Global Top 32 ranking worldwide in HackerOne | Top 8% at TryHackMe",
  },
  {
    title: "Visiting Lecturer",
    company: "NUST",
    period: "01/2025–Present",
    description: "Working as Visiting Lecturer for MS Cyber security courses",
  },
  {
    title: "Microsoft Certified Trainer (MCT and MIEE)",
    period: "03/2021–Present",
  },
  {
    title: "Cisco Certified Instructor (CCAI)",
    company: "Cisco Networking Academy",
    period: "11/2020–Present",
  },
  {
    title: "Subject Matter Expert",
    company: "CertiProf",
    period: "11/2020–Present",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Biography</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My academic journey, professional experience, and community contributions
            </p>
          </div>

          {/* Academic Qualifications */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Academic Qualifications</h2>
            </div>

            <div className="space-y-6">
              {academicQualifications.map((qual, index) => (
                <div key={index} className="border-gradient p-6 hover:glow transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">{qual.degree}</h3>
                      <p className="text-primary">{qual.institution}</p>
                      {qual.details && (
                        <p className="text-muted-foreground text-sm mt-2">{qual.details}</p>
                      )}
                    </div>
                    <span className="text-primary font-display text-sm whitespace-nowrap">{qual.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Professional Experience</h2>
            </div>

            <div className="space-y-6">
              {professionalExperience.map((exp, index) => (
                <div key={index} className="border-gradient p-6 hover:glow transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">{exp.title}</h3>
                      <p className="text-primary">{exp.company}</p>
                      <p className="text-muted-foreground text-sm mt-2">{exp.description}</p>
                    </div>
                    <span className="text-primary font-display text-sm whitespace-nowrap">{exp.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Volunteer Work */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Volunteer/Community Work</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {volunteerWork.map((work, index) => (
                <div key={index} className="border-gradient p-6 hover:glow transition-all duration-300">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{work.title}</h3>
                  <span className="text-primary font-display text-sm">{work.period}</span>
                  {work.description && (
                    <p className="text-muted-foreground text-sm mt-2">{work.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Freelance Services */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Bug className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Freelance Services / Experience</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {freelanceServices.map((service, index) => (
                <div key={index} className="border-gradient p-6 hover:glow transition-all duration-300">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{service.title}</h3>
                  {service.company && <p className="text-primary text-sm">{service.company}</p>}
                  <span className="text-muted-foreground font-display text-sm">{service.period}</span>
                  {service.description && (
                    <p className="text-muted-foreground text-sm mt-2">{service.description}</p>
                  )}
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

export default About;
