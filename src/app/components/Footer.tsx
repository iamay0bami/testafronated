import { motion } from "motion/react";
import { Youtube, Instagram, Twitter } from "lucide-react";
import { FaTiktok, FaMedium } from "react-icons/fa";
import { Link } from "react-router";

const logoImage = "/logo.png";

export function Footer() {
  return (
    <footer className="relative py-20 md:py-32 px-4 md:px-8 bg-black overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.03, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="text-[12vw] md:text-[15vw] lg:text-[18vw] font-black tracking-tighter whitespace-nowrap"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          AFRONATED
        </motion.h2>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <img src={logoImage} alt="Afronated" className="h-12 w-auto mb-4" style={{ mixBlendMode: 'lighten', filter: 'brightness(1.2) contrast(1.1)' }} />
            <p className="text-white/60 leading-relaxed">
              A creative media collective amplifying African voices through powerful storytelling and innovative content.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h3 className="text-xl font-bold mb-4 text-white">QUICK LINKS</h3>
            <ul className="space-y-3">
              {[['/#mission', 'About'], ['/#interviews', 'Watch'], ['/submit', 'Submit'], ['/#team', 'Team'], ['/partner', 'Partner']].map(([href, label]) => (
                <li key={href}><Link to={href} className="text-white/60 hover:text-[#ef4444] transition-colors">{label}</Link></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h3 className="text-xl font-bold mb-4 text-white">CONNECT</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { href: 'https://www.youtube.com/@Afronated', icon: <Youtube className="w-5 h-5" />, label: 'YouTube' },
                { href: 'https://www.tiktok.com/@afronated', icon: <FaTiktok className="w-5 h-5" />, label: 'TikTok' },
                { href: 'https://medium.com/@afro-nated', icon: <FaMedium className="w-5 h-5" />, label: 'Medium' },
                { href: 'https://www.instagram.com/afro.nated', icon: <Instagram className="w-5 h-5" />, label: 'Instagram' },
                { href: 'https://x.com/AfroNated', icon: <Twitter className="w-5 h-5" />, label: 'X' },
              ].map(({ href, icon, label }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#ef4444] hover:border-[#ef4444] hover:text-white transition-all duration-300">
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="w-full h-px bg-white/10 mb-8"></div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2026 Afronated. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#ef4444] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#ef4444] transition-colors">Terms of Service</Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-[#ef4444]/30 to-transparent"></div>
    </footer>
  );
}
