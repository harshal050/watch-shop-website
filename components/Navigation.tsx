import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export function Navigation() {
  const whatsappUrl = 'https://wa.me/918460000500?text=Hello%20Yogi%20Watch%20Co.%20I%20would%20like%20to%20inquire%20about%20your%20watches.';

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-light tracking-wide text-foreground">
            Yogi Watch Co.
          </Link>

          {/* Center Navigation */}
          <div className="hidden md:flex gap-8">
            <Link href="#products" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              Products
            </Link>
            <Link href="#contact" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              Contact
            </Link>
            <a href="#about" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              About
            </a>
          </div>

          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors text-sm font-medium"
          >
            <MessageCircle size={18} />
            <span className="hidden sm:inline">Chat</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
