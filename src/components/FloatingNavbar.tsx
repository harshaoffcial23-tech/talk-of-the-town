import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PhoneCall } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

interface FloatingNavbarProps {
  onNavigateMenu: () => void;
  onNavigateHome: () => void;
  currentPage: "home" | "menu";
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  onNavigateMenu,
  onNavigateHome,
  currentPage,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (currentPage === "menu") return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll Spy Logic
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href === "#menu") {
      onNavigateMenu();
      return;
    }

    if (currentPage === "menu") {
      onNavigateHome();
      // Wait for page transition to home, then scroll
      setTimeout(() => {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          const offsetPosition = targetElement.offsetTop - 80;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
      return;
    }

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offsetPosition = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-4 sm:px-8 py-4 ${
          isScrolled ? "pt-4" : "pt-6"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 py-3.5 px-6 sm:px-8 rounded-full ${
            isScrolled
              ? "glassmorphism shadow-2xl border border-white/10 backdrop-blur-lg translate-y-0"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Logo & Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-luxury-gold/30 group-hover:border-luxury-gold transition-colors duration-300">
              <img
                src="https://lh4.googleusercontent.com/-zYCP91aFphQ/AAAAAAAAAAI/AAAAAAAAAAA/EOdmQjo2JnE/s44-p-k-no-ns-nd/photo.jpg"
                alt="TOT Logo"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg leading-none tracking-widest text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                T O T
              </span>
              <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-gold/60 mt-0.5 group-hover:text-luxury-cream transition-colors duration-300">
                Talk Of The Town
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative py-1 font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-300 focus:outline-none"
                  style={{
                    color: isActive ? "#d4af37" : "rgba(252, 250, 242, 0.7)",
                  }}
                >
                  <span className="relative z-10 hover:text-luxury-gold transition-colors duration-300">
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Call / Reservation Button */}
          <div className="hidden md:block">
            <a
              href="tel:918122404753"
              className="flex items-center gap-2 px-5 py-2 rounded-full border border-luxury-gold/30 hover:border-luxury-gold bg-luxury-gold/5 hover:bg-luxury-gold/15 text-luxury-gold text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 active:scale-95 group shadow-lg"
            >
              <PhoneCall className="w-3.5 h-3.5 group-hover:animate-bounce" />
              <span>Call Lounge</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full glassmorphism text-luxury-cream hover:text-luxury-gold focus:outline-none transition-colors duration-300 border border-white/5 active:scale-95"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Glassmorphic Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[76px] left-4 right-4 z-30 glassmorphism-gold rounded-3xl border border-white/10 shadow-2xl p-6 md:hidden flex flex-col gap-6 backdrop-blur-2xl"
          >
            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between py-2 text-sm uppercase tracking-widest font-sans font-medium border-b border-white/5 last:border-0 hover:text-luxury-gold transition-colors duration-300"
                    style={{
                      color: isActive ? "#d4af37" : "rgba(252, 250, 242, 0.8)",
                    }}
                  >
                    <span>{link.label}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_8px_#d4af37]" />}
                  </a>
                );
              })}
            </div>

            {/* Mobile CTAs */}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleNavClick(e, "#contact");
                }}
                className="w-full text-center py-3 rounded-full bg-luxury-gold hover:bg-luxury-goldLight text-luxury-black font-sans font-semibold text-xs uppercase tracking-widest shadow-lg hover:shadow-luxury-gold/20 transition-all duration-300"
              >
                Reserve a Table
              </a>
              <a
                href="tel:918122404753"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-luxury-gold/40 text-luxury-gold bg-transparent font-sans font-semibold text-xs uppercase tracking-widest hover:bg-luxury-gold/10 transition-all duration-300"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call +91 8122404753</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
