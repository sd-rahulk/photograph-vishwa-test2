import { useState, useEffect } from 'react';
import { Camera, Instagram, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Journal', id: 'journal' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrollY > 50
            ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="group flex items-center gap-3 cursor-pointer text-left"
          >
            <div className="relative w-8 h-8 flex items-center justify-center border border-white/30 rounded-full overflow-hidden group-hover:border-amber-200/50 transition-colors duration-300">
              <Camera className="w-4 h-4 text-zinc-300 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div>
              <span className="font-serif text-lg tracking-[0.2em] text-white uppercase group-hover:text-amber-100 transition-colors duration-300">
                Aurelia Sterling
              </span>
              <span className="hidden sm:block text-[8px] tracking-[0.3em] uppercase text-zinc-500 font-mono">
                Fine Art & Editorial
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`text-xs uppercase tracking-[0.2em] font-mono transition-all duration-300 cursor-pointer relative py-1 ${
                  activeSection === item.id
                    ? 'text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-amber-200"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Contact CTA & Socials */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <div className="h-4 w-[1px] bg-white/10"></div>
            <button
              onClick={() => handleLinkClick('contact')}
              className="group flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-mono text-zinc-100 hover:text-amber-100 transition-all duration-300 border border-white/10 hover:border-amber-200/45 px-5 py-2.5 rounded-full bg-white/2 cursor-pointer"
            >
              Book Shoot
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={() => handleLinkClick('contact')}
              className="text-[10px] uppercase tracking-[0.15em] font-mono text-amber-100 border border-amber-200/20 px-3 py-1.5 rounded-full"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:bg-white/5 transition-all text-white cursor-pointer"
            >
              <Menu className="w-4 h-4 cursor-pointer" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-xl lg:hidden flex flex-col justify-between p-8"
          >
            {/* Header in Drawer */}
            <div className="flex justify-between items-center">
              <div>
                <span className="font-serif text-md tracking-[0.2em] text-white uppercase">
                  Aurelia Sterling
                </span>
                <p className="text-[7px] tracking-[0.3em] uppercase text-zinc-500 font-mono mt-0.5">
                  Fine Art & Editorial
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:bg-white/5 transition-all text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Nav Menu Lists */}
            <div className="flex flex-col gap-6 py-8">
              {navItems.map((item, index) => (
                <motion.button
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left text-2xl font-serif tracking-widest text-zinc-200 hover:text-amber-100 transition-colors cursor-pointer py-1 ${
                    activeSection === item.id ? 'text-amber-100 italic pl-2' : ''
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.08 }}
                onClick={() => handleLinkClick('contact')}
                className="text-left text-2xl font-serif tracking-widest text-amber-200 italic"
              >
                Book Shooting
              </motion.button>
            </div>

            {/* Footer in Drawer */}
            <div className="border-t border-white/5 pt-6 flex justify-between items-center text-zinc-500 text-xs font-mono">
              <span className="tracking-wider">London • Tokyo • Tuscany</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-zinc-300"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
