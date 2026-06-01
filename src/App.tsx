import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingNavbar } from "./components/FloatingNavbar";
import { FloatingBottle } from "./components/FloatingBottle";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { FeaturedMenu } from "./sections/FeaturedMenu";
import { SignatureDishes } from "./sections/SignatureDishes";
import { Gallery } from "./sections/Gallery";
import { Statistics } from "./sections/Statistics";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./sections/Contact";
import { GourmetMenu } from "./pages/GourmetMenu";
import { MapPin, Phone, Clock, ArrowUp } from "lucide-react";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<"home" | "menu">("home");

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavigateMenu = () => {
    setCurrentPage("menu");
    window.scrollTo(0, 0);
  };

  const handleNavigateHome = () => {
    setCurrentPage("home");
  };

  return (
    <div className="relative min-h-screen bg-luxury-black text-luxury-cream overflow-x-hidden font-sans">
      
      {/* Floating Awwwards-style Glassmorphism Navbar */}
      <FloatingNavbar
        currentPage={currentPage}
        onNavigateMenu={handleNavigateMenu}
        onNavigateHome={handleNavigateHome}
      />

      {/* Floating Scroll-Linked Soda/Cocktail Liquid Bottle Widget */}
      <FloatingBottle />

      {/* State-Based Page Transition Coordinator */}
      <AnimatePresence mode="wait">
        {currentPage === "home" ? (
          <motion.div
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section - Cinematic spotlight reveal clip-path mask */}
            <Hero onExploreMenu={handleNavigateMenu} />

            {/* About Section - Story, Family Gatherings, Michelin Philosophy */}
            <About />

            {/* Featured Menu - Interactive Dum Biryanis & Starters Category Tabs */}
            <FeaturedMenu />

            {/* Signature Dishes Section - Large Editorial Parallax Cards Showcase */}
            <SignatureDishes />

            {/* Masonry Luxury Gallery - Food, Interior, Dining Moments & Zoom Hovers */}
            <Gallery />

            {/* Testimonials Review Slider Section with Amber Lighting Glows */}
            <section id="reviews" className="relative w-full py-20 bg-luxury-black overflow-hidden border-t border-white/5">
              <div className="absolute inset-0 grid-bg-overlay opacity-[0.02] pointer-events-none" />
              <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <div className="flex items-center justify-center gap-2.5 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
                    <span className="font-sans text-xs uppercase tracking-[0.25em] font-medium text-luxury-gold">
                      Guest Journal
                    </span>
                  </div>
                  <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-luxury-cream">
                    Loved By The <span className="italic text-luxury-gold">Gastronomes.</span>
                  </h2>
                </div>
                <Testimonials />
              </div>
            </section>

            {/* Statistics Section - Numerical animated Count-up counters */}
            <Statistics />

            {/* Contact & Reservations - WhatsApp prefilled bookings, Dark styled map iframe */}
            <Contact />

            {/* Premium Luxury Editorial Footer */}
            <footer className="relative w-full py-16 bg-luxury-black border-t border-white/5 overflow-hidden">
              <div className="absolute inset-0 grid-bg-overlay opacity-[0.015] pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-luxury-amber/20 via-luxury-gold/30 to-luxury-amber/20" />

              <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
                
                {/* Logo & Identity - 4 Cols */}
                <div className="lg:col-span-4 space-y-6">
                  <a href="#home" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-luxury-gold/40 group-hover:border-luxury-gold transition-colors duration-300">
                      <img
                        src="https://lh4.googleusercontent.com/-zYCP91aFphQ/AAAAAAAAAAI/AAAAAAAAAAA/EOdmQjo2JnE/s44-p-k-no-ns-nd/photo.jpg"
                        alt="TOT Logo"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-xl leading-none tracking-widest text-luxury-cream">T O T</span>
                      <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold/70 mt-1">Talk Of The Town</span>
                    </div>
                  </a>
                  <p className="font-sans text-xs text-luxury-cream/50 leading-relaxed max-w-xs">
                    Upholding exquisite Hyderabadi cooking standards. Bringing Michelin-star visual narratives, warm spaces, and legendary Dum Biryanis under one lounge.
                  </p>
                  <div className="flex items-center gap-3">
                    <a href="#" aria-label="Instagram link" className="p-2.5 rounded-full glassmorphism text-luxury-cream/70 hover:text-luxury-gold border border-white/5 hover:border-luxury-gold/30 transition-all duration-300">
                      <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                    <a href="#" aria-label="Facebook link" className="p-2.5 rounded-full glassmorphism text-luxury-cream/70 hover:text-luxury-gold border border-white/5 hover:border-luxury-gold/30 transition-all duration-300">
                      <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                    </a>
                  </div>
                </div>

                {/* Quick links - 2 Cols */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="font-serif text-lg text-luxury-cream font-medium tracking-wide">Quick Navigation</h4>
                  <div className="flex flex-col gap-2.5 font-sans text-xs uppercase tracking-widest text-luxury-cream/60">
                    <a href="#home" className="hover:text-luxury-gold transition-colors duration-300">Home</a>
                    <a href="#about" className="hover:text-luxury-gold transition-colors duration-300">About Story</a>
                    <a href="#menu" className="hover:text-luxury-gold transition-colors duration-300">Gourmet Menu</a>
                    <a href="#gallery" className="hover:text-luxury-gold transition-colors duration-300">Lounge Gallery</a>
                    <a href="#contact" className="hover:text-luxury-gold transition-colors duration-300">Reservations</a>
                  </div>
                </div>

                {/* Location details - 4 Cols */}
                <div className="lg:col-span-4 space-y-4">
                  <h4 className="font-serif text-lg text-luxury-cream font-medium tracking-wide">Lounge Desk</h4>
                  <div className="space-y-3 font-sans text-xs text-luxury-cream/60">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        APGOs Coop HSG Society, Manjeera Pipeline Rd, Hafeezpet, Hyderabad, Telangana 500049
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                      <a href="tel:918122404753" className="hover:text-luxury-gold transition-colors duration-300 font-bold">
                        +91 8122404753
                      </a>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        Monday - Sunday: 12:00 PM – 1:00 AM
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action scroll back to top - 2 Cols */}
                <div className="lg:col-span-2 flex justify-end">
                  <button
                    onClick={handleScrollToTop}
                    className="p-4 rounded-2xl glassmorphism border border-white/10 hover:border-luxury-gold/40 text-luxury-cream hover:text-luxury-gold bg-luxury-black/30 hover:bg-luxury-gold/5 transition-all duration-300 focus:outline-none flex items-center justify-center gap-1 shadow-lg active:scale-95 group"
                    aria-label="Scroll to top"
                  >
                    <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
                    <span className="font-sans text-[9px] uppercase tracking-widest font-semibold hidden sm:inline">To Top</span>
                  </button>
                </div>

              </div>

              {/* Copywrite lines */}
              <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-12 pt-8 border-t border-white/5 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] uppercase tracking-widest text-luxury-cream/40">
                <p>© {new Date().getFullYear()} TOT Talk of the Town. All rights reserved.</p>
                <p className="flex items-center gap-1.5">
                  <span>Designed & Built by</span>
                  <a
                    href="https://harshavardhan-beta.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-luxury-gold hover:text-luxury-cream transition-colors duration-300 font-bold hover:underline"
                  >
                    M Harshavardhan
                  </a>
                </p>
              </div>

            </footer>
          </motion.div>
        ) : (
          <GourmetMenu key="gourmet-menu-view" onBack={handleNavigateHome} />
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;
