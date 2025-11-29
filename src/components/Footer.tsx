import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-lg">IAESTE</div>
                <div className="text-xs text-slate-400">LC JECRC</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              International Association for the Exchange of Students for Technical Experience - Empowering global student mobility.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/opportunities" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  Opportunities
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="mb-4">Departments</h4>
            <ul className="space-y-2">
              <li className="text-sm text-slate-400">Human Resources</li>
              <li className="text-sm text-slate-400">Public Relations</li>
              <li className="text-sm text-slate-400">Corporate Relations</li>
              <li className="text-sm text-slate-400">Event Management</li>
              <li className="text-sm text-slate-400">Technical Team</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                <span>JECRC Foundation, Jaipur, Rajasthan, India</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-5 h-5 flex-shrink-0 text-blue-400" />
                <span>iaeste@jecrc.ac.in</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="w-5 h-5 flex-shrink-0 text-blue-400" />
                <span>+91 XXX XXX XXXX</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>
            &copy; {currentYear} IAESTE LC JECRC. All rights reserved. | Designed with 💙 for global student exchange
          </p>
        </div>
      </div>
    </footer>
  );
}
