import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Calendar, Building, ExternalLink } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Contact me</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get in touch for collaborations, speaking engagements, or consulting opportunities
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-2xl font-bold gradient-text">Hafiz Muhammad Attaullah</h2>

              {/* Positions */}
              <div className="space-y-6">
                <div className="border-gradient p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Cybersecurity Researcher</h3>
                      <p className="text-muted-foreground text-sm">Multimedia University</p>
                      <p className="text-muted-foreground text-sm">Faculty of Computing and Informatics, Cyberjaya, Malaysia</p>
                    </div>
                  </div>
                </div>

                <div className="border-gradient p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">CISO</h3>
                      <p className="text-muted-foreground text-sm">NanoTechx Inc.</p>
                      <p className="text-muted-foreground text-sm">1st Floor, Khayaban e Shamsheer, DHA phase V, Karachi</p>
                    </div>
                  </div>
                </div>

                <div className="border-gradient p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Lecturer</h3>
                      <p className="text-muted-foreground text-sm">Mohammad Ali Jinnah University</p>
                      <p className="text-muted-foreground text-sm">Faculty of Computing, D Block, Office DFO5- Room 24, Karachi, Pakistan</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-foreground">+92 316 311 6336</p>
                    <p className="text-muted-foreground text-sm">+92 21 111-87-87-87 (Ext: 428)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <a href="mailto:muhammad.attaullah@jinnah.edu" className="text-foreground hover:text-primary transition-colors">
                      muhammad.attaullah@jinnah.edu
                    </a>
                    <br />
                    <a href="mailto:attaullahshafiq10@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      attaullahshafiq10@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <p className="text-foreground">Karachi, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Right Column - Office Hours & CTA */}
            <div className="space-y-8">
              {/* Profile Image */}
              <div className="border-gradient overflow-hidden">
                <img
                  src="https://attaullah.com.pk/wp-content/uploads/2024/04/344799499_253666587053652_148762976866930097_n.jpg"
                  alt="HM Attaullah"
                  className="w-full aspect-square object-cover"
                />
              </div>

              {/* Office Hours */}
              <div className="border-gradient p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold">Office Hours</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Mon and Wed at 10:50 am to 11:40 am in office DF-O5
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Daily: After Maghreb Salat to Ishaa Athan (Teams ONLY) – Text me first
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    You can email me your questions anytime and I will answer ASAP
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    If the above times don't suit you, email me to set up a good time
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <div className="border-gradient p-6 text-center">
                <h3 className="text-xl font-bold mb-2">Interested in a Collaboration?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  If you're interested in working with me, please get in touch. Or feel free to just say hi. I like that too.
                </p>
                <Button variant="hero" size="lg" asChild>
                  <a href="https://calendly.com/attaullahshafiq10/15min" target="_blank" rel="noopener noreferrer">
                    <Calendar className="w-5 h-5" />
                    Schedule Appointment
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
