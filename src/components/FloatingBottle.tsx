import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const FloatingBottle: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  // Smooth out the scroll animation for an elegant liquid fluid feel
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  // Map the scroll percentage to liquid heights (SVG coordinates)
  // Our liquid fill goes from y = 145 (empty) to y = 45 (fully filled) inside the bottle SVG
  const fillY = useTransform(smoothScrollProgress, [0, 1], [145, 45]);
  const fillHeight = useTransform(smoothScrollProgress, [0, 1], [0, 100]);
  
  const [percentVal, setPercentVal] = useState(0);

  useEffect(() => {
    // Show bottle after scrolling down 5%
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setIsVisible(latest > 0.03);
      setPercentVal(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : 0.8,
        y: isVisible ? 0 : 50 
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center select-none"
    >
      {/* Liquid Fill Percent Indicator */}
      <div className="mb-2 px-2.5 py-1 rounded-full glassmorphism text-[10px] uppercase font-sans tracking-widest text-luxury-gold flex items-center gap-1.5 shadow-lg border border-luxury-gold/20 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-pulse"></span>
        <span>Taste Progress {percentVal}%</span>
      </div>

      <div className="relative group cursor-pointer">
        {/* Soft Background Radial Glow */}
        <div className="absolute inset-0 w-16 h-36 bg-luxury-amber/20 blur-xl rounded-full group-hover:bg-luxury-amber/35 transition-all duration-500 opacity-60 group-hover:scale-125" />

        {/* Bottle SVG Frame */}
        <div className="relative w-16 h-36 flex items-center justify-center p-1 rounded-2xl glassmorphism-light border border-white/5 shadow-2xl transition-all duration-300 group-hover:border-luxury-gold/30">
          <svg
            width="48"
            height="120"
            viewBox="0 0 80 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            {/* Liquid Fill Path - Animated dynamically based on scroll */}
            <g clipPath="url(#bottle-clip)">
              {/* Main Liquid Block */}
              <motion.rect
                x="15"
                y={fillY}
                width="50"
                height={fillHeight}
                fill="url(#liquid-gradient)"
                initial={{ y: 145 }}
              />

              {/* Liquid Wave Effect on Top */}
              <motion.path
                d="M 15 145 Q 27.5 140 40 145 T 65 145 L 65 200 L 15 200 Z"
                fill="url(#liquid-gradient)"
                style={{ y: useTransform(smoothScrollProgress, [0, 1], [0, -100]) }}
                className="opacity-90"
              />

              {/* Tiny Floating Bubbles Inside Liquid */}
              {isVisible && (
                <>
                  <motion.circle cx="30" cy="110" r="1.5" fill="#fcfaf2" opacity="0.6" animate={{ y: [0, -40, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
                  <motion.circle cx="50" cy="130" r="1" fill="#fcfaf2" opacity="0.4" animate={{ y: [0, -60, 0] }} transition={{ repeat: Infinity, duration: 4, delay: 1, ease: "linear" }} />
                  <motion.circle cx="42" cy="90" r="2" fill="#fcfaf2" opacity="0.5" animate={{ y: [0, -30, 0] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.5, ease: "linear" }} />
                  <motion.circle cx="25" cy="140" r="1.2" fill="#fcfaf2" opacity="0.5" animate={{ y: [0, -50, 0] }} transition={{ repeat: Infinity, duration: 3.5, delay: 1.5, ease: "linear" }} />
                </>
              )}
            </g>

            {/* Premium Frosted Glass Bottle Outline */}
            <path
              d="M34 25 C34 20, 46 20, 46 25 L46 45 C46 50, 63 60, 65 75 L65 165 C65 175, 58 180, 50 180 L30 180 C22 180, 15 175, 15 165 L15 75 C17 60, 34 50, 34 45 Z"
              stroke="url(#bottle-glass-gradient)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Bottle Neck Details */}
            <rect x="31" y="20" width="18" height="5" rx="1" stroke="url(#bottle-glass-gradient)" strokeWidth="1.5" />
            <line x1="34" y1="35" x2="46" y2="35" stroke="url(#bottle-glass-gradient)" strokeWidth="1.2" strokeOpacity="0.4" />
            <line x1="34" y1="40" x2="46" y2="40" stroke="url(#bottle-glass-gradient)" strokeWidth="1.2" strokeOpacity="0.4" />

            {/* Glass Highlights / Reflection Lines */}
            <path
              d="M20 85 L20 155"
              stroke="#fcfaf2"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity="0.25"
            />
            <path
              d="M60 90 L60 145"
              stroke="#fcfaf2"
              strokeWidth="1"
              strokeLinecap="round"
              strokeOpacity="0.12"
            />

            {/* Inner Brand "TOT" Emblem on Bottle */}
            <text
              x="40"
              y="115"
              textAnchor="middle"
              className="font-serif text-[15px] font-bold tracking-wider"
              fill="#fcfaf2"
              fillOpacity={percentVal > 40 ? "0.85" : "0.25"}
              style={{ transition: "fill-opacity 0.4s" }}
            >
              TOT
            </text>

            <defs>
              {/* Clip path inside the bottle shape to restrict liquid boundaries */}
              <clipPath id="bottle-clip">
                <path d="M34 25 C34 20, 46 20, 46 25 L46 45 C46 50, 63 60, 65 75 L65 165 C65 175, 58 180, 50 180 L30 180 C22 180, 15 175, 15 165 L15 75 C17 60, 34 50, 34 45 Z" />
              </clipPath>

              {/* Glowing Amber-Gold Liquid Gradient */}
              <linearGradient id="liquid-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f5a623" />
                <stop offset="60%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#8b6508" />
              </linearGradient>

              {/* Glass Reflection Gradient */}
              <linearGradient id="bottle-glass-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fcfaf2" stopOpacity="0.8" />
                <stop offset="35%" stopColor="#d4af37" stopOpacity="0.3" />
                <stop offset="70%" stopColor="#fcfaf2" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0.7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </motion.div>
  );
};
