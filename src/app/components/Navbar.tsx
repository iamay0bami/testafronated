import { motion } from "motion/react";
import { Youtube, Instagram, Twitter, Menu, X } from "lucide-react";
import { FaTiktok, FaMedium } from "react-icons/fa";
import { Link, useLocation } from "react-router";
import { useState } from "react";

const logoImage = "/logo.png";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 md:px-8"
      >
        <div className="flex items-center justify-between w-full max-w-6xl px-4 md:px-8 py-3 md:py-4 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl">
          {/* Logo - Home Button */}
          <Link 
            to="/"
            className="flex-shrink-0 transition-transform hover:scale-105 active:scale-95"
          >
            <img 
              src={logoImage} 
              alt="Afronated" 
              className="h-8 md:h-10 w-auto" 
              style={{ 
                mixBlendMode: 'lighten',
                filter: 'brightness(1.2) contrast(1.1)'
              }} 
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {location.pathname === '/' ? (
              <>
                <button
                  onClick={() => scrollToSection('mission')}
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  ABOUT
                </button>
                <button
                  onClick={() => scrollToSection('interviews')}
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  WATCH
                </button>
                <button
                  onClick={() => scrollToSection('team')}
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  TEAM
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  HOME
                </Link>
                <Link
                  to="/#mission"
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  ABOUT
                </Link>
                <Link
                  to="/#interviews"
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  WATCH
                </Link>
                <Link
                  to="/#team"
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                >
                  TEAM
                </Link>
              </>
            )}
            <Link
              to="/submit"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
            >
              SUBMIT
            </Link>
            <Link
              to="/partner"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
            >
              PARTNER
            </Link>
          </div>

          {/* Social Icons + Mobile Menu Button */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Desktop Social Icons */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="https://www.youtube.com/@Afronated"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#ef4444] transition-colors"
              >
                <Youtube className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a
                href="https://www.instagram.com/afro.nated"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#ef4444] transition-colors"
              >
                <Instagram className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a
                href="https://x.com/AfroNated"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#ef4444] transition-colors"
              >
                <Twitter className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white/80 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          y: isMobileMenuOpen ? 0 : -20,
          pointerEvents: isMobileMenuOpen ? "auto" : "none"
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-24 left-0 right-0 z-40 md:hidden px-4"
      >
        <div className="bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-6 space-y-4">
            {location.pathname === '/' ? (
              <>
                <button onClick={() => scrollToSection('mission')} className="w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">ABOUT</button>
                <button onClick={() => scrollToSection('interviews')} className="w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">WATCH</button>
                <button onClick={() => scrollToSection('team')} className="w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">TEAM</button>
              </>
            ) : (
              <>
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">HOME</Link>
                <Link to="/#mission" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">ABOUT</Link>
                <Link to="/#interviews" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">WATCH</Link>
                <Link to="/#team" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">TEAM</Link>
              </>
            )}
            <Link to="/submit" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">SUBMIT</Link>
            <Link to="/partner" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all font-medium tracking-wide">PARTNER</Link>
          </div>

          <div className="h-px bg-white/10"></div>

          <div className="p-6">
            <p className="text-xs text-white/40 uppercase tracking-wider mb-4">Connect With Us</p>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.youtube.com/@Afronated" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-[#ef4444] hover:border-[#ef4444] transition-all">
                <Youtube className="w-4 h-4" /><span className="text-sm">YouTube</span>
              </a>
              <a href="https://www.instagram.com/afro.nated" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-[#ef4444] hover:border-[#ef4444] transition-all">
                <Instagram className="w-4 h-4" /><span className="text-sm">Instagram</span>
              </a>
              <a href="https://www.tiktok.com/@afronated" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-[#ef4444] hover:border-[#ef4444] transition-all">
                <FaTiktok className="w-4 h-4" /><span className="text-sm">TikTok</span>
              </a>
              <a href="https://x.com/AfroNated" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-[#ef4444] hover:border-[#ef4444] transition-all">
                <Twitter className="w-4 h-4" /><span className="text-sm">X</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
