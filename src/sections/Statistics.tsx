import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Utensils, ThumbsUp, Calendar } from "lucide-react";

interface StatItemProps {
  icon: React.ReactNode;
  endValue: number;
  suffix?: string;
  label: string;
  description: string;
}

const CountUp: React.FC<{ end: number; suffix?: string; trigger: boolean }> = ({ end, suffix = "", trigger }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const incrementTime = 30; // 30ms intervals
    const steps = Math.ceil(duration / incrementTime);
    const stepValue = end / steps;

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end, trigger]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const StatCard: React.FC<StatItemProps> = ({ icon, endValue, suffix, label, description }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glassmorphism p-8 rounded-3xl border border-white/5 hover:border-luxury-gold/30 shadow-xl hover:shadow-2xl transition-all duration-500 backdrop-blur-md flex flex-col items-center text-center group"
    >
      {/* Icon Frame */}
      <div className="p-4 rounded-2xl glassmorphism-light border border-white/5 text-luxury-gold mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:text-luxury-cream group-hover:bg-luxury-gold/15">
        {icon}
      </div>

      {/* Dynamic Count Counter */}
      <h3 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-cream tracking-wide">
        <CountUp end={endValue} suffix={suffix} trigger={isInView} />
      </h3>

      {/* Meta Label */}
      <h4 className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-luxury-gold mt-3">
        {label}
      </h4>

      {/* Description detail */}
      <p className="font-sans text-[10px] sm:text-xs text-luxury-cream/45 leading-relaxed mt-2.5 max-w-[200px]">
        {description}
      </p>
    </motion.div>
  );
};

export const Statistics: React.FC = () => {
  return (
    <section className="relative w-full py-20 bg-luxury-black overflow-hidden border-t border-white/5">
      {/* Background visual components */}
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.02] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-luxury-amber/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Core Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          
          <StatCard
            icon={<Users className="w-6 h-6" />}
            endValue={12000}
            suffix="+"
            label="Happy Customers"
            description="Welcoming food lovers from across Hyderabad."
          />

          <StatCard
            icon={<Utensils className="w-6 h-6" />}
            endValue={150000}
            suffix="+"
            label="Dishes Served"
            description="Exquisite plates engineered with culinary perfection."
          />

          <StatCard
            icon={<ThumbsUp className="w-6 h-6" />}
            endValue={4500}
            suffix="+"
            label="Positive Reviews"
            description="Ranked 5 stars for taste, portion size & neat presentation."
          />

          <StatCard
            icon={<Calendar className="w-6 h-6" />}
            endValue={5}
            suffix="+"
            label="Years of Service"
            description="Upholding Hyderabadi stellar culinary legacy."
          />

        </div>

      </div>
    </section>
  );
};
