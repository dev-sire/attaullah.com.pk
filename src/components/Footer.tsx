import { Linkedin, Facebook, Instagram, Github, Twitter, Youtube, ExternalLink, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/attaullahshafiq10/", label: "LinkedIn" },
  { icon: Facebook, href: "https://facebook.com/iamAttaullah10/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/iamAttaullah10/", label: "Instagram" },
  { icon: Github, href: "https://github.com/attaullahshafiq10", label: "GitHub" },
  { icon: Twitter, href: "http://twitter.com/iamAttaullah10/", label: "Twitter" },
  { icon: Youtube, href: "https://www.youtube.com/c/HafizMuhammadAttaullah", label: "YouTube" },
  { icon: ExternalLink, href: "https://linktr.ee/hmattaullah", label: "Linktree" },
];

const Footer = () => {
  return (
    <footer className="bg-card/50 border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/50">
                <img
                  src="https://attaullah.com.pk/wp-content/uploads/2024/04/326240751_582966673166937_6096316930348719569_n.jpg"
                  alt="HM Attaullah"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-display font-bold text-foreground">HM Attaullah</span>
                <span className="block text-xs text-muted-foreground">Cybersecurity Expert</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Passionate about leveraging technology for a secure and connected world.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:attaullah@ieee.org" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                attaullah@ieee.org
              </a>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                +92 316 311 6336
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Karachi, Pakistan
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-border bg-card/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} HM Attaullah. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
