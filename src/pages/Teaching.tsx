import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CollaborationCTA from "@/components/CollaborationCTA";
import { GraduationCap, Users, Award } from "lucide-react";

const courses = [
  {
    semester: "Fall'24",
    courses: [
      "[CS4330] Advance Topics in Network Security (MS-CS)",
      "[CE3240] Information and Network Security (Section A and B)",
    ],
  },
  {
    semester: "Spring'24",
    courses: [
      "[CS4330] Cyber Security (Section A and B)",
      "[CE3240] Data Communication and Networks",
    ],
  },
  {
    semester: "Spring'23",
    courses: [
      "[CS4330] Cyber Security",
      "[CS3220] Operating Systems",
      "[CS4310] Information and Network Security",
      "[CS1410] Computer Programming",
    ],
  },
];

const masterStudents = [
  { name: "SYED MUHAMMAD MUSHTAHER UDDIN", id: "MS-CS 794-2022", university: "Indus University, Karachi, Pakistan", term: "Fall'2024" },
  { name: "SYED ZAEEM UL HASAN", id: "SP23-MSCS-0003", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Fall'2024" },
  { name: "MUHAMMAD HARRIS", id: "SP23-MSSE-0005", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Fall'2024" },
  { name: "HUSSAIN RAZA RIZVI", id: "SP23-MSCS-0012", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Fall'2024" },
  { name: "ABDUL SABOOR", id: "FA23-MSPM-0015", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Fall'2024" },
  { name: "YOUSUF MUHAMMAD QASIM", id: "SP23-MSPM-0019", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Fall'2024" },
  { name: "SYED HASSAN ABID TIRMIZI", id: "SP23-MSPM-0021", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Spring'2024" },
  { name: "SYED MUHAMMAD JUNAID ABBAS", id: "FA20-MSCS-0009", university: "Mohammad Ali Jinnah University, Karachi Pakistan", term: "Fall'2023" },
];

const undergradFYPs = [
  { students: "ABDULLAH AHMED, SYED NABEEL HUSSAIN RIZVI, KUNZA ELAHI", term: "Fall'23", note: "This work got the 1st Prize in FYP Exhibition/Showcase event" },
  { students: "KASHIF AHMED KHAN, MUHAMMAD MUNIM, MUHAMMAD IZHAN", term: "Spring'24", note: "" },
  { students: "MUHAMMAD TAYYAB AHMED, AMMAR AHMED, RIZWAN AMIR", term: "Spring'24", note: "" },
  { students: "SYED AUN ALI, AYESHA JAWAID, ALI AHMED MANGI", term: "Fall'24", note: "" },
];

const certificationTrainings = [
  { year: "2024", certs: ["CCNA", "OSCP"] },
  { year: "2023", certs: ["OSCP", "CyberOps Associates"] },
];

const Teaching = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Teaching</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I am teaching courses at Mohammad Ali Jinnah University. If you have any specific questions about course topics, feel free to message my office or ping me via email.
            </p>
          </div>

          {/* Courses */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Faculty of Computing, Mohammad Ali Jinnah University</h2>
            </div>

            <p className="text-muted-foreground mb-6 italic">Taught and partially designed the following courses:</p>

            <div className="grid md:grid-cols-3 gap-6">
              {courses.map((sem) => (
                <div key={sem.semester} className="border-gradient p-6">
                  <h3 className="text-primary font-display font-semibold mb-4">{sem.semester}</h3>
                  <ul className="space-y-2">
                    {sem.courses.map((course, idx) => (
                      <li key={idx} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="text-primary">•</span>
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Master Students */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Master Degree Research/Thesis Students</h2>
            </div>

            <p className="text-muted-foreground mb-6">(Under my Supervision / Co-Supervision)</p>

            <div className="grid md:grid-cols-2 gap-4">
              {masterStudents.map((student, idx) => (
                <div key={idx} className="border-gradient p-4 hover:glow transition-all duration-300">
                  <h4 className="text-foreground font-semibold text-sm">{student.name}</h4>
                  <p className="text-primary text-xs">{student.id}</p>
                  <p className="text-muted-foreground text-xs">{student.university}</p>
                  <span className="text-muted-foreground text-xs">Term: {student.term}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Undergrad FYPs */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Undergrad FYP Research/Thesis</h2>
            </div>

            <div className="space-y-4">
              {undergradFYPs.map((fyp, idx) => (
                <div key={idx} className="border-gradient p-4 hover:glow transition-all duration-300">
                  <p className="text-foreground font-medium text-sm">{fyp.students}</p>
                  <span className="text-primary text-xs">Term: {fyp.term}</span>
                  {fyp.note && (
                    <p className="text-secondary text-xs mt-1 font-medium">[{fyp.note}]</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Certification Trainings */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Professional (Industrial) Certification Trainings</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {certificationTrainings.map((training) => (
                <div key={training.year} className="border-gradient p-6">
                  <h3 className="text-primary font-display font-semibold mb-4">{training.year}</h3>
                  <div className="flex flex-wrap gap-2">
                    {training.certs.map((cert, idx) => (
                      <span key={idx} className="bg-primary/20 text-primary text-sm px-3 py-1 rounded-full">
                        {cert}
                      </span>
                    ))}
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

export default Teaching;
