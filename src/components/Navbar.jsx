import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navLinks = [
  { label: 'Travel', href: '#travel-marketing' },
  { label: 'Karya', href: '#work' },
  { label: 'Sosmed', href: '#social-strategy' },
  { label: 'Mengajar', href: '#training' },
  { label: 'Tentang', href: '#about' },
  { label: 'Pengalaman', href: '#experience' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled ? 'border-rule bg-canvas/95 backdrop-blur-sm' : 'border-rule bg-canvas'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-[15px] font-semibold tracking-tight text-ink">
          {profile.brandName}
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 md:flex lg:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted transition-colors hover:text-ink lg:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={profile.contact.emailHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-opacity hover:opacity-65"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-canvas text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Navigasi mobile"
            className="overflow-hidden border-t border-rule bg-canvas md:hidden"
          >
            <div className="divide-y divide-rule px-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-sm font-medium text-ink"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profile.contact.emailHref}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-3.5 text-sm font-medium text-ink"
              >
                <Mail className="h-4 w-4" />
                <span>Kirim Email</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
