import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-max mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-4 text-primary-foreground">
              temp4 Consulting LLP
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Specialized ATM consultancy focused on the operational, human, and safety aspects of change in the aviation industry.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-medium mb-4 text-primary-foreground">
              Quick Links
            </h4>
            <nav className="space-y-2">
              <Link to="/" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                About Us
              </Link>
              <Link to="/services" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Our Services
              </Link>
              <Link to="/contact" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-medium mb-4 text-primary-foreground">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:admin@temp4consulting.com"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                admin@temp4consulting.com
              </a>
              <a
                href="tel:+16474986698"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +1 (647) 498-6698
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/20">
          <p className="text-center text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Temp 4 Consulting LLP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
