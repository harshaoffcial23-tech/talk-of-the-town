import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { MagneticButton } from "../components/MagneticButton";
import { Calendar, Utensils, Star, Clock } from "lucide-react";

interface HeroProps {
  onExploreMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Audio playback failed:", err);
      });
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);


  // Motion values for full-viewport mouse parallax shift (Webflow style)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for smooth lag-free translations
  const springConfig = { damping: 40, stiffness: 160, mass: 0.5 };
  const parallaxX = useSpring(mouseX, springConfig);
  const parallaxY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Calculate mouse position relative to center of viewport for subtle parallax translations
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile || !heroRef.current) return;
    const { width, height, left, top } = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2); // Normalized between -1 and 1
    const y = (e.clientY - top - height / 2) / (height / 2); // Normalized between -1 and 1
    
    // Subtle opposite translation to background video for depth
    mouseX.set(x * -25);
    mouseY.set(y * -25);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  // Headline split strings for rise-and-fade timing reveal
  const titleWordsRow1 = ["Where", "Every", "Meal"];
  const titleWordsRow2 = ["Becomes", "A", "Memory."];

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-screen bg-[#060403] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Self-contained Keyframe styles for Infinite Ticker Marquee & Audio visualizer */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 28s linear infinite;
        }
        @keyframes soundWave {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        .bar-1 { animation: soundWave 0.6s ease-in-out infinite; }
        .bar-2 { animation: soundWave 0.8s ease-in-out infinite 0.15s; }
        .bar-3 { animation: soundWave 0.5s ease-in-out infinite 0.3s; }
        .bar-4 { animation: soundWave 0.7s ease-in-out infinite 0.05s; }
      `}</style>

      {/* 1. CINEMATIC FULLSCREEN VIDEO EXPERIENCE (Honey Travels style) */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          scale: 1.06 // Scaled slightly to prevent black edges during parallax translations
        }}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-professional-kitchen-4621-large.mp4"
            type="video/mp4"
          />
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920"
            alt="Cinematic Kitchen preparation"
            className="w-full h-full object-cover"
          />
        </video>
      </motion.div>

      {/* 2. SUBTLE OVERLAY (20-30%) FOR TEXT READABILITY */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/35 via-luxury-black/20 to-luxury-black/40 z-10 pointer-events-none" />

      {/* Subtle Grid overlay for luxury editorial styling */}
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.035] z-15 pointer-events-none" />

      {/* 3. WARHOL ARCHITECTURAL GRID LINES (Framing the Entire Viewport) */}
      <div className="absolute inset-y-0 left-6 sm:left-12 border-l border-luxury-gold/10 z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-6 sm:right-12 border-r border-luxury-gold/10 z-20 pointer-events-none" />
      <div className="absolute inset-x-6 sm:inset-x-12 top-20 border-t border-luxury-gold/10 z-20 pointer-events-none" />
      <div className="absolute inset-x-6 sm:inset-x-12 bottom-16 border-b border-luxury-gold/10 z-20 pointer-events-none" />

      {/* 4. VERTICALLY CENTERED CONTENT WITH MINIMAL DISTRACTIONS */}
      <div className="relative z-30 flex-grow w-full max-w-6xl mx-auto px-6 sm:px-16 flex flex-col items-center justify-center text-center">
        
        {/* Subtle, beautiful gold label tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-6 h-[1px] bg-luxury-gold/50" />
          <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-luxury-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.3)] flex items-center gap-2">
            <Star className="w-3.5 h-3.5 fill-luxury-gold text-luxury-gold" />
            <span>Hafeezpet, Hyderabad</span>
          </span>
          <div className="w-6 h-[1px] bg-luxury-gold/50" />
        </motion.div>

        {/* Large Editorial split-word typography reveal */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-normal leading-[1.02] tracking-wide text-luxury-cream text-center mb-8 flex flex-col items-center">
          {/* Headline Row 1 */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 overflow-hidden py-1">
            {titleWordsRow1.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden relative">
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1.4,
                    delay: idx * 0.12,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          {/* Headline Row 2 */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 overflow-hidden py-1">
            {titleWordsRow2.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden relative">
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1.4,
                    delay: 0.4 + idx * 0.12,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className={`inline-block select-text ${
                    word === "Memory." ? "italic text-luxury-gold text-stroke-gold" : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>
        </h1>

        {/* Subheadline narrative with smooth delayed fade */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-xs sm:text-base md:text-lg text-luxury-cream/75 max-w-2xl mx-auto leading-relaxed mt-2"
        >
          Exceptional flavors, elegant ambience, and unforgettable dining experiences.
        </motion.p>

        {/* Action CTAs staggered smoothly */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-12 w-full sm:w-auto"
        >
          {/* Reserve Table CTA */}
          <MagneticButton
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-luxury-gold hover:bg-luxury-goldLight text-luxury-black font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl hover:shadow-luxury-gold/25 active:scale-95 group">
              <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Reserve Table</span>
            </button>
          </MagneticButton>

          {/* Explore Menu CTA */}
          <MagneticButton
            onClick={onExploreMenu}
            className="w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-luxury-gold/45 hover:border-luxury-gold bg-luxury-gold/5 hover:bg-luxury-gold/15 text-luxury-gold font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 group">
              <Utensils className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
              <span>Explore Menu</span>
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Floating Audio Controller - Sensory Luxury Cinematic Ambient Experience */}
      <div className="absolute bottom-20 sm:bottom-20 lg:bottom-36 left-6 sm:left-12 lg:left-16 z-35 flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="p-3 rounded-full glassmorphism border border-white/10 hover:border-luxury-gold/45 text-luxury-gold hover:text-luxury-cream bg-luxury-black/40 hover:bg-luxury-gold/10 transition-all duration-300 flex items-center justify-center active:scale-95 shadow-2xl relative group cursor-pointer"
          aria-label={isPlaying ? "Mute ambient music" : "Play ambient music"}
        >
          {/* Pulsing Visualizer SVG Wave */}
          <div className="w-5 h-4 flex items-end justify-center gap-[3px]">
            <div className={`w-[2px] bg-luxury-gold rounded-full transition-all duration-300 ${isPlaying ? 'bar-1' : 'h-1'}`} />
            <div className={`w-[2px] bg-luxury-gold rounded-full transition-all duration-300 ${isPlaying ? 'bar-2' : 'h-2'}`} />
            <div className={`w-[2px] bg-luxury-gold rounded-full transition-all duration-300 ${isPlaying ? 'bar-3' : 'h-1.5'}`} />
            <div className={`w-[2px] bg-luxury-gold rounded-full transition-all duration-300 ${isPlaying ? 'bar-4' : 'h-1'}`} />
          </div>
          
          {/* Tooltip on hover */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 rounded-xl bg-luxury-black/95 border border-luxury-gold/25 font-sans text-[8px] uppercase tracking-widest text-luxury-gold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-2xl">
            {isPlaying ? "Sound: ON • 80 BPM" : "Play Ambient Vibe"}
          </div>
        </button>

        <div className="hidden sm:flex flex-col text-left font-sans gap-0.5 select-none pointer-events-none">
          <span className="uppercase text-[8px] tracking-widest font-bold text-luxury-gold/80">Cinematic Ambient</span>
          <p className="leading-none text-luxury-cream/40 text-[9px] uppercase tracking-wider">
            Elegant Piano & Strings
          </p>
        </div>

        <audio
          ref={audioRef}
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
          loop
          preload="auto"
        />
      </div>

      {/* 5. WARHOL METADATA IN THE VIEWPORT CORNERS */}
      
      {/* Bottom Left Corner: Operational hours */}
      <div className="absolute bottom-20 left-10 sm:left-16 z-30 hidden lg:flex flex-col text-left font-sans gap-1 select-none pointer-events-none">
        <div className="flex items-center gap-2 text-luxury-gold">
          <Clock className="w-3.5 h-3.5" />
          <span className="uppercase text-[9px] tracking-widest font-bold">Operational Hours</span>
        </div>
        <p className="leading-tight text-luxury-cream/80 text-xs">
          Mon - Sun: 12:00 PM – 01:00 AM
        </p>
      </div>

      {/* Bottom Right Corner: Ticket Barcode Line Graphic */}
      <div className="absolute bottom-20 right-10 sm:right-16 z-30 hidden lg:flex flex-col items-end gap-1.5 select-none pointer-events-none">
        <div className="flex items-center gap-[2.5px] opacity-25">
          {[...Array(18)].map((_, i) => (
            <div
              key={i}
              className="bg-luxury-cream"
              style={{
                width: i % 3 === 0 ? "3.5px" : i % 4 === 0 ? "1px" : "2px",
                height: "18px"
              }}
            />
          ))}
        </div>
        <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-cream/35">TOT-INVITATION-2021</span>
      </div>

      {/* 6. INFINITE SCROLLING TICKER MARQUEE */}
      <div className="absolute bottom-0 left-0 right-0 h-10 border-t border-luxury-gold/10 bg-luxury-black/90 flex items-center overflow-hidden z-25">
        <div className="animate-marquee font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-luxury-gold/60 select-none">
          <div className="flex items-center gap-6 whitespace-nowrap min-w-full justify-around">
            <span>Talk of the Town Multicuisine Lounge</span>
            <span>•</span>
            <span>Royal Hyderabadi Dum Biryani</span>
            <span>•</span>
            <span>Premium Dining Sanctuary</span>
            <span>•</span>
            <span>Est. 2021 Hyderabad</span>
            <span>•</span>
            <span>The CULINARY ANTHOLOGY VOLUME I</span>
            <span>•</span>
          </div>
          <div className="flex items-center gap-6 whitespace-nowrap min-w-full justify-around">
            <span>Talk of the Town Multicuisine Lounge</span>
            <span>•</span>
            <span>Royal Hyderabadi Dum Biryani</span>
            <span>•</span>
            <span>Premium Dining Sanctuary</span>
            <span>•</span>
            <span>Est. 2021 Hyderabad</span>
            <span>•</span>
            <span>The CULINARY ANTHOLOGY VOLUME I</span>
            <span>•</span>
          </div>
        </div>
      </div>
    </section>
  );
};
