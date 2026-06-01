import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Users, Award, Heart } from "lucide-react";

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full py-24 sm:py-32 bg-luxury-black overflow-hidden"
    >
      {/* Background Grid Accent */}
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.03] pointer-events-none" />

      {/* Ambient Lights */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-luxury-amber/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Editorial Narrative - 7 Cols */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Elegant Header Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] font-medium text-luxury-gold">
                Our Story
              </span>
            </div>

            {/* Narrative Editorial Heading */}
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-luxury-cream mb-8">
              A Culinary Sanctuary <br />
              <span className="italic text-luxury-gold font-normal">Of Exquisite Flavors.</span>
            </h2>

            {/* Narrative Body */}
            <div className="font-sans text-sm sm:text-base text-luxury-cream/70 space-y-6 leading-relaxed">
              <p>
                Nestled in the vibrant heart of Hafeezpet, Hyderabad, <strong className="text-luxury-cream font-medium">TOT Talk of the Town</strong> stands as an architectural and culinary tribute to fine dining. Designed for those who seek more than just a meal, our lounge encapsulates a Michelin-inspired dedication to hospitality.
              </p>
              <p>
                We believe that dining is a theatrical orchestration—where slow-motion food preparation under dramatic lighting meets the warm laughter of family gatherings. Every dish is handcrafted, utilizing local artisanal ingredients and traditional spice infusions to recreate royal Hyderabadi culinary inheritances.
              </p>
              <p>
                From premium corporate lounges to intimate family dinners, our warm ambient lighting, modern textured wood carvings, and premium leather seating define an atmosphere that invites conversation and builds memories that linger long after the final course.
              </p>
            </div>

            {/* Key Quality Pillars Grid */}
            <div className="grid grid-cols-2 gap-6 mt-12 pt-8 border-t border-white/5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl glassmorphism border border-luxury-gold/20 text-luxury-gold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-luxury-cream leading-none">Premium Lounge</h4>
                  <p className="font-sans text-[11px] text-luxury-cream/50 mt-1 uppercase tracking-wider">Michelin Aesthetics</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl glassmorphism border border-luxury-gold/20 text-luxury-gold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-luxury-cream leading-none">Family Gatherings</h4>
                  <p className="font-sans text-[11px] text-luxury-cream/50 mt-1 uppercase tracking-wider">Spacious & Warm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl glassmorphism border border-luxury-gold/20 text-luxury-gold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-luxury-cream leading-none">Signature Dishes</h4>
                  <p className="font-sans text-[11px] text-luxury-cream/50 mt-1 uppercase tracking-wider">Aromatic Masterpieces</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl glassmorphism border border-luxury-gold/20 text-luxury-gold">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-luxury-cream leading-none">Warm Hospitality</h4>
                  <p className="font-sans text-[11px] text-luxury-cream/50 mt-1 uppercase tracking-wider">Guests First Always</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Parallax Imagery spread - 5 Cols */}
          <div className="lg:col-span-5 relative w-full h-[550px] flex items-center justify-center">
            
            {/* Primary Main Image - Front Face of Lounge Interior */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
              className="absolute w-[80%] h-[380px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-10"
              style={{ top: "30px", left: "10px" }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000"
                alt="TOT Luxury Fine Dining Ambience"
                className="w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <p className="font-serif text-2xl text-luxury-cream">Modern Lounge</p>
                <p className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold mt-1">Hafeezpet, Hyderabad</p>
              </div>
            </motion.div>

            {/* Secondary Overlapping Image - Chef plated dish */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="absolute w-[60%] h-[240px] rounded-3xl overflow-hidden shadow-2xl border border-luxury-gold/20 z-20"
              style={{ bottom: "20px", right: "10px" }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/40 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800"
                alt="Michelin-Star Plated Dish Preparation"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Absolute floating detail quote element */}
            <div className="absolute top-[20px] right-[20px] z-20 px-6 py-4 glassmorphism-gold rounded-2xl border border-luxury-gold/30 shadow-xl max-w-[200px] backdrop-blur-md hidden sm:block">
              <span className="font-serif text-3xl text-luxury-gold block leading-none">“</span>
              <p className="font-sans text-[11px] italic text-luxury-cream/80 leading-relaxed">
                The food was spectacular and the glowing lounge is magnificent.
              </p>
              <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold block mt-2 font-bold">
                — Google Review
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
