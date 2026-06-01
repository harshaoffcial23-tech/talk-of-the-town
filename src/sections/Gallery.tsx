import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Image as ImageIcon, Play } from "lucide-react";

interface GalleryItem {
  id: number;
  category: "food" | "interior" | "moments";
  title: string;
  subtitle: string;
  image: string;      // Thumbnail image URL / Local path
  spanClass: string;  // For masonry grid layout
  isVideo?: boolean;
  videoUrl?: string;
}

// 1. DYNAMIC DATA ALLOCATION FOR ALL 58 ORIGINAL LOCAL IMAGES + VIDEOS
const galleryData: GalleryItem[] = [];

// Primary cover item: unnamed.jpg (exterior night photo)
galleryData.push({
  id: 0,
  category: "interior",
  title: "TOT Night Exterior Facade",
  subtitle: "Backlit brand signage, glowing ambient glass, and Gelato Factory entrance",
  image: "/gallery/unnamed.jpg",
  spanClass: "md:col-span-2 md:row-span-2"
});

// Plated signature item: unnamed.webp (plated special dish)
galleryData.push({
  id: 100,
  category: "food",
  title: "Chef Signature Dum Biryani",
  subtitle: "Aromatic slow-cooked long-grain basmati layered with royal spices",
  image: "/gallery/unnamed.webp",
  spanClass: "md:col-span-1 md:row-span-1"
});

// Loop and load unnamed (1).webp through unnamed (56).webp
for (let i = 1; i <= 56; i++) {
  const catIndex = i % 3;
  const category = catIndex === 0 ? "food" : catIndex === 1 ? "interior" : "moments";
  
  const titleIndex = i % 10;
  const titles = [
    "Royal Plated Dum Biryani",
    "Atmospheric Illuminated Lounge",
    "Gourmet Crispy Starter",
    "Marble Buddha Sanctuary",
    "Glowing Gold Emblem Entrance",
    "Master Chef Flame Cooking",
    "Premium Leather Family Booth",
    "Decadent Cardamom Dessert",
    "Velvety Gelato Factory Scoops",
    "Cozy Dine-In Seating Table"
  ];
  
  const subtitleIndex = i % 10;
  const subtitles = [
    "Aromatic layered basmati steamed with royal spice blends",
    "Warm cascading drop lights and premium textured wood",
    "Golden-brown, crunchy gourmet bites served with sauce",
    "Serene white marble sculpture under targeted spotlights",
    "Talk of the Town premium multi-cuisine dining hall entrance",
    "Master Chef flame wok-tossing sequences under high heat",
    "Spacious, plush leather booths for cherished moments",
    "Sponge-infused sweet endings cooked to golden perfection",
    "Velvety fresh cream cold gelatos whipped from cocoa",
    "Plush cozy seating enclaves designed for relaxation"
  ];
  
  let spanClass = "md:col-span-1 md:row-span-1";
  if (i % 8 === 0) spanClass = "md:col-span-2 md:row-span-2";
  else if (i % 5 === 0) spanClass = "md:col-span-2 md:row-span-1";
  else if (i % 3 === 0) spanClass = "md:col-span-1 md:row-span-2";

  galleryData.push({
    id: i,
    category,
    title: `${titles[titleIndex]} #${i}`,
    subtitle: subtitles[subtitleIndex],
    image: `/gallery/unnamed (${i}).webp`,
    spanClass
  });
}

// 2. STUNNING HIGH-SPEED CINEMATIC VIDEOS (Adapted from Honey Travels storytelling)
galleryData.push(
  {
    id: 201,
    category: "moments",
    title: "Kitchen Flambé Cooking",
    subtitle: "High-speed wok tossing and flame searing theater by our Master Chefs",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800",
    spanClass: "md:col-span-2 md:row-span-1",
    isVideo: true,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-professional-kitchen-4621-large.mp4"
  },
  {
    id: 202,
    category: "moments",
    title: "Lounge Drink Crafting",
    subtitle: "Cinematic close-up of a slow velvety wine pour on a premium table",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800",
    spanClass: "md:col-span-1 md:row-span-1",
    isVideo: true,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-pouring-red-wine-into-a-glass-in-a-restaurant-4632-large.mp4"
  },
  {
    id: 203,
    category: "food",
    title: "Sizzling Steak Theater",
    subtitle: "Close-up iron griddle cooking sequences under high searing heat",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    spanClass: "md:col-span-1 md:row-span-1",
    isVideo: true,
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-steak-cooking-on-a-sizzling-grill-4638-large.mp4"
  }
);

// Individual card component
const GalleryCard: React.FC<{
  item: GalleryItem;
  onClick: () => void;
}> = ({ item, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-3xl overflow-hidden shadow-xl border border-white/5 group cursor-pointer backdrop-blur-sm ${item.spanClass}`}
      onClick={onClick}
    >
      {/* display thumbnail image */}
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[12s] ease-out"
        loading="lazy"
      />

      {/* Play Button Overlay (for Videos) */}
      {item.isVideo && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <motion.div
            whileHover={{ scale: 1.15 }}
            className="p-4 rounded-full bg-luxury-gold/80 border border-luxury-gold/50 text-luxury-black backdrop-blur-md shadow-2xl flex items-center justify-center"
          >
            <Play className="w-6 h-6 fill-luxury-black text-luxury-black ml-0.5" />
          </motion.div>
        </div>
      )}

      {/* Dark Hover overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/35 to-transparent opacity-45 group-hover:opacity-85 transition-opacity duration-500 z-10" />

      {/* Golden Corner Accents on Hover */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-luxury-gold/0 group-hover:border-luxury-gold/60 transition-all duration-500 z-20" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-luxury-gold/0 group-hover:border-luxury-gold/60 transition-all duration-500 z-20" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-luxury-gold/0 group-hover:border-luxury-gold/60 transition-all duration-500 z-20" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-luxury-gold/0 group-hover:border-luxury-gold/60 transition-all duration-500 z-20" />

      {/* Magnifier Icon */}
      {!item.isVideo && (
        <div className="absolute top-6 right-6 p-2 rounded-full glassmorphism border border-white/10 text-luxury-cream opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 z-20">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      )}

      {/* Text details reveal */}
      <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
        <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-gold border border-luxury-gold/30 px-2.5 py-0.5 rounded-full bg-luxury-black/60 backdrop-blur-md">
          {item.isVideo ? "cinematic video" : item.category}
        </span>
        <h4 className="font-serif text-lg sm:text-xl text-luxury-cream mt-2.5 leading-none">
          {item.title}
        </h4>
        <p className="font-sans text-[10px] text-luxury-cream/70 mt-1.5 leading-relaxed truncate">
          {item.subtitle}
        </p>
      </div>
    </motion.div>
  );
};

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "food" | "interior" | "moments">("all");
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(9); // Initial visible count

  const filteredData = filter === "all" ? galleryData : galleryData.filter(item => item.category === filter);
  const visibleData = filteredData.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 9, filteredData.length));
  };

  const handleCardClick = (item: GalleryItem) => {
    if (item.isVideo && item.videoUrl) {
      setActiveVideo(item.videoUrl);
    } else {
      setActivePhoto(item.image);
    }
  };

  return (
    <section
      id="gallery"
      className="relative w-full py-24 sm:py-32 bg-luxury-dark overflow-hidden border-t border-white/5"
    >
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.03] pointer-events-none" />
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] bg-luxury-amber/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
            <span className="font-sans text-xs uppercase tracking-[0.25em] font-medium text-luxury-gold">
              Visual Chronicle
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-luxury-cream">
            The Gallery Of <span className="italic text-luxury-gold">Memories.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-luxury-cream/50 mt-4 max-w-md mx-auto">
            Browse through {galleryData.length} original photographs of our multicuisine dining lounges, family tables, Buddha sanctuary, and kitchen flambé theater.
          </p>
        </div>

        {/* Gallery Filter Nav */}
        <div className="flex justify-center items-center gap-3 sm:gap-6 mb-12 flex-wrap font-sans text-xs uppercase tracking-widest font-semibold text-luxury-cream/60">
          {(["all", "food", "interior", "moments"] as const).map(cat => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setVisibleCount(9); // Reset visible count on filter switch
              }}
              className={`py-2 px-4 transition-all duration-300 focus:outline-none border-b-2 active:scale-95 ${
                filter === cat
                  ? "border-luxury-gold text-luxury-gold"
                  : "border-transparent hover:text-luxury-gold"
              }`}
            >
              {cat === "all" ? "All Scenes" : cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px] max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {visibleData.map(item => (
              <GalleryCard
                key={item.id}
                item={item}
                onClick={() => handleCardClick(item)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Trigger CTA */}
        {visibleCount < filteredData.length && (
          <div className="text-center mt-16">
            <button
              onClick={handleLoadMore}
              className="px-8 py-3.5 rounded-full border border-luxury-gold/45 hover:border-luxury-gold bg-luxury-gold/5 hover:bg-luxury-gold/15 text-luxury-gold font-sans font-semibold text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 flex items-center gap-2.5 mx-auto cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
              <span>Load More Scenes ({filteredData.length - visibleCount} remaining)</span>
            </button>
          </div>
        )}

      </div>

      {/* Lightbox / Fullscreen Modal Backdrop (Dual Support for Photos & Playing Videos) */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-luxury-black/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden border border-white/15"
            >
              <img
                src={activePhoto}
                alt="Exquisite Details Lightbox"
                className="max-w-full max-h-[80vh] object-contain rounded-3xl"
              />
            </motion.div>
            <div className="absolute top-6 right-6 font-sans text-xs uppercase tracking-widest text-luxury-cream/40 flex items-center gap-1.5 select-none animate-pulse">
              <span>Click anywhere to close</span>
            </div>
          </motion.div>
        )}

        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-luxury-black/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden border border-white/15 bg-black"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking player controls
            >
              <video
                src={activeVideo}
                autoPlay
                controls
                loop
                playsInline
                className="w-full max-h-[80vh] object-contain rounded-3xl"
              />
            </motion.div>
            <div className="absolute top-6 right-6 font-sans text-xs uppercase tracking-widest text-luxury-cream/40 flex items-center gap-1.5 select-none animate-pulse" onClick={() => setActiveVideo(null)}>
              <span>Click outside to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
