import Link from 'next/link';
import { MessageCircle, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const whatsappUrl = 'https://wa.me/918460000500?text=Hello%20Yogi%20Watch%20Co.%20I%20would%20like%20to%20inquire%20about%20your%20watches.';

  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-light tracking-wide mb-4">
              Yogi Watch Co.
            </h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Crafting premium timepieces since 2004. Excellence in every tick.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-background mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link href="#products" className="hover:text-background transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#about" className="hover:text-background transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-medium text-background mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+918460000500" className="hover:text-background transition-colors">
                  +91 8460 000 500
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span>Rajkot, Gujarat</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-medium text-background mb-4">Connect</h4>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors text-sm font-medium"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
            <p>
              © 2024 Yogi Watch Co. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-background transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
