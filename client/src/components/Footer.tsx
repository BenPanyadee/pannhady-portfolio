import { Facebook, ArrowUp, MessageCircle } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-glow-lg mb-2">Pannhady</h3>
            <p className="text-foreground/60 text-sm">
              A passionate student developer building the future, one line of code at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-accent mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/60 hover:text-accent transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-accent mb-4">Follow Me</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/Panyadee.Volarvongsa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border-glow-cyan-sm rounded-lg hover:glow-cyan transition-all duration-300 hover:scale-110"
              >
                <Facebook size={20} className="text-accent" />
              </a>
              <a
                href="https://wa.me/856209341666"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border-glow-cyan-sm rounded-lg hover:glow-cyan transition-all duration-300 hover:scale-110"
              >
                <MessageCircle size={20} className="text-accent" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm text-center sm:text-left">
            © {currentYear} Pannhady Volarvongsa. All rights reserved.
          </p>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-2 border-glow-cyan-sm rounded-lg hover:glow-cyan transition-all duration-300 hover:scale-110"
          >
            <ArrowUp size={20} className="text-accent" />
          </button>
        </div>
      </div>

      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />
    </footer>
  );
}
