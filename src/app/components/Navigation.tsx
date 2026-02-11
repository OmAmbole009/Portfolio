import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent flex items-center justify-center">
              <span className="text-white text-sm" style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                OA
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://github.com/OmAmbole009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-white transition-all"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              GitHub
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border py-4">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://github.com/OmAmbole009"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-white transition-all inline-flex items-center justify-center"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
