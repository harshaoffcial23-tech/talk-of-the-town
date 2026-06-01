import React, { useState, useEffect } from "react";
import { ArrowLeft, BookOpen, ChevronRight, ChevronLeft, Flame } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";

interface MenuItem {
  name: string;
  singlePrice?: string;
  fullPrice?: string;
  familyPrice?: string;
  jumboPrice?: string;
  priceText?: string;
  description: string;
  spicy?: boolean;
  image: string; // Curated matching gourmet stock photo
}

interface GourmetMenuProps {
  onBack: () => void;
}

// Mapped exactly to highly relevant gourmet stock links!
const vegBiryanis: MenuItem[] = [
  { name: "Veg Biryani", singlePrice: "₹149", fullPrice: "₹199", familyPrice: "₹329", description: "Fresh garden vegetables marinated in lounge spices, dum cooked with basmati.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300" },
  { name: "Paneer Biryani", singlePrice: "₹179", fullPrice: "₹249", familyPrice: "₹499", description: "Fresh soft paneer cubes marinated in spiced yogurt and layered with basmati.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=300" },
  { name: "Paneer Kaju Biryani", singlePrice: "₹199", fullPrice: "₹299", familyPrice: "₹549", description: "Delectable blend of crispy pan-seared paneer cubes and roasted cashews.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=300" },
  { name: "Mushroom Biryani", singlePrice: "₹179", fullPrice: "₹249", familyPrice: "₹499", description: "Earth-fresh sautéed mushrooms layered in rich saffron cardamoms rice.", image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=300" },
  { name: "Kaju Biryani", singlePrice: "₹199", fullPrice: "₹299", familyPrice: "₹549", description: "Fragrant basmati rice layered with generous golden roasted cashews.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=300" },
  { name: "Mixed Veg Biryani", fullPrice: "₹299", description: "A decadent mix of paneer, vegetables, mushrooms, and cashews slow-cooked.", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=300" }
];

const nonVegBiryanis1: MenuItem[] = [
  { name: "TOT Special Biryani", fullPrice: "₹299", description: "Chef's signature double-cooked basmati rice with slow-braised meats.", spicy: true, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=300" },
  { name: "Chicken Dum Biryani", singlePrice: "₹149", fullPrice: "₹249", familyPrice: "₹549", jumboPrice: "₹699", description: "Classic Hyderabadi marinated chicken slow dum-cooked, served with raita.", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=300" },
  { name: "Chicken Fry Piece Biryani", singlePrice: "₹159", fullPrice: "₹259", description: "Fragrant saffron rice layered with crispy golden deep fried chicken pieces.", spicy: true, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=300" },
  { name: "Chicken Lollipop Biryani", singlePrice: "₹259", fullPrice: "₹329", description: "Crispy chicken lollipops layered over dum basmati saffron rice.", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=300" },
  { name: "Chicken Tikka Biryani", fullPrice: "₹349", description: "Tandoori-fired smokey red chicken tikka chunks layered with rich gravy.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=300" },
  { name: "Chicken 65 Biryani", fullPrice: "₹299", description: "Southern style curry leaf tempered Chicken 65 chunks layered over basmati.", spicy: true, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=300" }
];

const nonVegBiryanis2: MenuItem[] = [
  { name: "Chicken Dilkush Biryani", singlePrice: "₹219", fullPrice: "₹349", description: "Chef's creation featuring slow-braised mild creamy chicken gravy.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=300" },
  { name: "Gongura Chicken Biryani", singlePrice: "₹199", fullPrice: "₹299", description: "Long-grain basmati layered with chicken tossed in sour sorrel leaves paste.", spicy: true, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=300" },
  { name: "Ulavacharu Chicken Biryani", fullPrice: "₹299", description: "Fragrant layered basmati cooked in rich horse gram broth reduction.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=300" },
  { name: "Chicken Mughlai Biryani", fullPrice: "₹299", description: "Rich, mild egg-drop layered chicken gravy cooked with saffron basmati.", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=300" },
  { name: "Mutton Biryani", singlePrice: "₹269", fullPrice: "₹369", familyPrice: "₹599", jumboPrice: "₹799", description: "Fragrant cardamoms basmati cooked with tender marinated baby goat chunks.", image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=300" },
  { name: "Gongura Mutton Biryani", fullPrice: "₹399", description: "Tender mutton chunks tossed in sour sorrel leaves paste layered over rice.", spicy: true, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=300" },
  { name: "Mutton Fry Piece Biryani", fullPrice: "₹349", description: "Layered basmati rice with pan-fried spicy crispy mutton pieces.", image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=300" },
  { name: "Mutton Keema Biryani", fullPrice: "₹399", description: "Spiced minced baby goat meat layered and dum-steamed with basmati rice.", image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=300" },
  { name: "Fish Biryani", singlePrice: "₹249", fullPrice: "₹349", description: "Gently pan-fried, spiced fish fillets layered between slow-steamed rice.", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=300" },
  { name: "Prawns Biryani", singlePrice: "₹249", fullPrice: "₹349", description: "Juicy pan-seared spiced prawns steamed in layers with saffron basmati.", image: "https://images.unsplash.com/photo-1559737607-357891154aae?q=80&w=300" }
];

const startersChinese: MenuItem[] = [
  { name: "Crispy Chicken Popcorn", priceText: "₹229", description: "Golden fried chicken popcorn seasoned with gourmet house spices, with dip.", image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=300" },
  { name: "Spicy Chicken Thai", priceText: "₹299", description: "Chicken wok-tossed in traditional fiery Thai red chili paste, basil and peppers.", spicy: true, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=300" },
  { name: "Thai Fried Rice", priceText: "₹249", description: "Fragrant stir-fried jasmine rice cooked with sweet holy basil, wild chillies.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=300" },
  { name: "Paneer Majestic", priceText: "₹249", description: "Soft cottage cheese strips tossed in curd, curry leaves and green chillies.", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=300" },
  { name: "Gobi Manchurian", priceText: "₹219", description: "Crispy cauliflower florets tossed in rich ginger-garlic soy dark sauce.", image: "https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=300" }
];

const continentalDesserts: MenuItem[] = [
  { name: "TOT Classic Sizzler", priceText: "₹379", description: "Sizzling platter featuring iron-seared steak, buttery garlic herb rice and greens.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300" },
  { name: "Alfredo Cream Pasta", priceText: "₹289", description: "Penne pasta sautéed in rich cream sauce loaded with fresh grated parmesan.", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=300" },
  { name: "Belgian Dark Chocolate Gelato", priceText: "₹149 / Scoop", description: "Rich, velvety handcrafted gelato whipped from premium Belgian cocoa beans.", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=300" },
  { name: "Saffron Pistachio Gelato", priceText: "₹169 / Scoop", description: "Luxury milk gelato infused with natural Kashmir saffron and Iranian pistachios.", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=300" },
  { name: "TOT Signature Tres Leches", priceText: "₹189", description: "Sponge cake steeped in three sweet milks, crowned with cream & gold leaves.", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=300" },
  { name: "Saffron Double Ka Meetha", priceText: "₹149", description: "Cardamom syrup soaked ghee bread pudding, topped with dry fruits & malai.", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=300" }
];

export const GourmetMenu: React.FC<GourmetMenuProps> = ({ onBack }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const totalPages = 4; // Cover + 3 sheets

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const renderDishes = (dishes: MenuItem[], isActive: boolean) => (
    <div className="space-y-4 pr-1 sm:pr-4">
      {dishes.map((dish, i) => (
        <div 
          key={i} 
          className="group/item border-b border-luxury-gold/10 pb-3 last:border-b-0 relative flex items-center justify-between gap-4"
        >
          {/* Main Info */}
          <div className="flex-grow max-w-[70%] sm:max-w-[75%]">
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-serif text-base sm:text-lg text-luxury-cream group-hover/item:text-luxury-gold transition-colors duration-300 flex items-center gap-1.5 leading-none">
                <span>{dish.name}</span>
                {dish.spicy && <Flame className="w-3.5 h-3.5 text-[#ff4500] fill-[#ff4500]" />}
              </h4>
              <span className="font-sans text-xs font-bold text-luxury-gold whitespace-nowrap">
                {dish.priceText || dish.fullPrice}
              </span>
            </div>
            <p className="font-sans text-[9px] sm:text-[10px] text-luxury-cream/50 leading-relaxed mt-1.5">
              {dish.description}
            </p>

            {/* Render mult-pricing sizes */}
            {(dish.singlePrice || dish.familyPrice || dish.jumboPrice) && (
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1.5 font-sans text-[8px] uppercase tracking-widest text-luxury-cream/35">
                {dish.singlePrice && (
                  <span>Sgl: <strong className="text-luxury-gold font-bold">{dish.singlePrice}</strong></span>
                )}
                {dish.fullPrice && (
                  <span>Fll: <strong className="text-luxury-gold font-bold">{dish.fullPrice}</strong></span>
                )}
                {dish.familyPrice && (
                  <span>Fam: <strong className="text-luxury-gold font-bold">{dish.familyPrice}</strong></span>
                )}
                {dish.jumboPrice && (
                  <span>Jmb: <strong className="text-luxury-gold font-bold">{dish.jumboPrice}</strong></span>
                )}
              </div>
            )}
          </div>

          {/* DISH PHOTO PANEL - 100% Flex Flow to guarantee zero overlaps & perfect scroll visibility! */}
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden border border-luxury-gold/30 flex-shrink-0 transition-all duration-700 ease-out origin-center bg-luxury-black/40 shadow-md relative"
            style={!isMobile ? {
              transformStyle: "preserve-3d",
              transform: isActive
                ? "perspective(400px) rotateY(-18deg) rotateX(12deg) scale(1.08) translateZ(10px)"
                : "perspective(400px) rotateY(0deg) rotateX(0deg) scale(1) translateZ(0px)",
              borderColor: isActive ? "#d4af37" : "rgba(212,175,55,0.2)",
              boxShadow: isActive ? "0 8px 18px rgba(212,175,55,0.18), 0 0 8px rgba(0,0,0,0.4)" : "none",
              transitionDelay: `${50 + i * 50}ms`
            } : {}}
          >
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/35 to-transparent pointer-events-none" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="relative min-h-screen bg-luxury-black text-luxury-cream overflow-x-hidden pt-20 pb-12 grid-bg-overlay flex flex-col justify-between select-none">
      
      {/* Dynamic Ambient Background Lights */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] bg-luxury-amber/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Desk */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 relative z-10 flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-4">
          <MagneticButton onClick={onBack}>
            <button className="p-3.5 rounded-full glassmorphism border border-white/10 text-luxury-gold hover:text-luxury-cream hover:border-luxury-gold/30 active:scale-95 transition-all duration-300">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </MagneticButton>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1 h-1 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
              <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-gold font-semibold">Hafeezpet Lounge</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-luxury-cream">
              The Gourmet <span className="italic text-luxury-gold">Anthology.</span>
            </h1>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-luxury-gold/60 font-sans text-[9px] uppercase tracking-widest bg-luxury-gold/5 border border-luxury-gold/15 px-4 py-2 rounded-full backdrop-blur-md">
          <BookOpen className="w-3.5 h-3.5 animate-bounce" />
          <span>Click page margins to flip & pop-up</span>
        </div>
      </div>

      {/* The 3D Book Layout Container */}
      <div className="relative flex-grow flex items-center justify-center py-6 px-4 sm:px-6">
        
        {/* Ambient candle glow behind the open book */}
        <div className="absolute w-[85%] h-[85%] max-w-4xl bg-luxury-amber/5 rounded-full blur-3xl opacity-80 pointer-events-none" />

        {/* 3D Pop-Up Book Frame - Tilted in 3D Perspective! */}
        <div 
          className="relative w-full max-w-5xl h-[660px] sm:h-[590px] flex items-center justify-center transition-transform duration-[1.5s] ease-out"
          style={{
            perspective: "1600px",
            transformStyle: "preserve-3d",
            transform: "rotateX(22deg) rotateY(0deg) rotateZ(0deg)"
          }}
        >
          
          {/* LEAF 0: THE BOOK COVER (Page Index 0) */}
          <div 
            className="absolute w-[47%] h-full rounded-r-3xl glassmorphism border-r-4 border-luxury-gold shadow-[20px_0_40px_rgba(0,0,0,0.8)] flex flex-col justify-between p-6 sm:p-12 z-30 transition-transform duration-1000 ease-in-out origin-left cursor-pointer"
            style={{
              left: "50%",
              transform: currentPage > 0 ? "rotateY(-180deg) translateZ(1px)" : "rotateY(0deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
            onClick={handleNext}
          >
            {/* Front Cover Artwork */}
            <div className="border border-luxury-gold/20 rounded-2xl h-full flex flex-col justify-between p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-amber/5 via-transparent to-luxury-black/55 pointer-events-none" />

              <div className="flex items-center justify-between border-b border-luxury-gold/15 pb-4">
                <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-gold">Volume I</span>
                <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-cream/40">Est. 2021</span>
              </div>

              {/* Embossed Backlit Emblem Logo */}
              <div className="flex flex-col items-center text-center py-10">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-luxury-gold/50 shadow-2xl p-0.5 group-hover:scale-105 transition-transform duration-500 mb-6 bg-luxury-black/60 flex items-center justify-center">
                  <img
                    src="https://lh4.googleusercontent.com/-zYCP91aFphQ/AAAAAAAAAAI/AAAAAAAAAAA/EOdmQjo2JnE/s44-p-k-no-ns-nd/photo.jpg"
                    alt="Emblem"
                    className="w-full h-full object-cover"
                  />
                  {/* Soft emblem ambient light */}
                  <div className="absolute inset-0 bg-luxury-gold/10 mix-blend-overlay" />
                </div>
                
                <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-none tracking-widest text-luxury-cream">
                  T O T
                </h2>
                <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-luxury-gold font-bold mt-2">
                  Talk Of The Town
                </p>
                <p className="font-serif text-xs italic text-luxury-cream/50 mt-4 leading-none font-light">
                  Multicuisine Lounge & Restaurant
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-luxury-gold/15 pt-4 text-[8px] uppercase tracking-widest text-luxury-gold">
                <span>The Culinary Anthology</span>
                <span className="flex items-center gap-1">
                  <span>Open Menu</span>
                  <ChevronRight className="w-3 h-3 text-luxury-gold animate-ping" />
                </span>
              </div>
            </div>
          </div>

          {/* LEAF 1: VEG BIRYANIS [LEFT] / NON-VEG BIRYANIS Part 1 [RIGHT] (Page Index 1) */}
          <div 
            className="absolute w-[47%] h-full bg-[#120e0c] rounded-l-3xl shadow-[inset_10px_0_30px_rgba(0,0,0,0.6)] flex z-20 transition-transform duration-1000 ease-in-out origin-right"
            style={{
              right: "50%",
              transform: currentPage >= 1 ? "rotateY(0deg)" : "rotateY(180deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
          >
            {/* Left Page (Flipped Cover Back / Veg Dum Biryanis Page) */}
            <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between relative border-r border-luxury-gold/5 bg-[#120e0c] rounded-l-3xl">
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-black/35 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold">Veg Dum Biryanis</span>
                <span className="font-sans text-[8px] text-luxury-cream/30">Page 1</span>
              </div>

              <div className="flex-grow py-6 overflow-y-auto pr-1 select-text">
                {renderDishes(vegBiryanis, currentPage === 1)}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <button onClick={handlePrev} className="flex items-center gap-1 font-sans text-[9px] uppercase tracking-widest text-luxury-gold/60 hover:text-luxury-gold transition-colors duration-300 cursor-pointer">
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Cover</span>
                </button>
                <span className="font-sans text-[8px] text-luxury-cream/40 uppercase tracking-widest font-semibold">T O T Lounge</span>
              </div>
            </div>
          </div>

          <div 
            className="absolute w-[47%] h-full bg-[#120e0c] rounded-r-3xl shadow-[inset_-10px_0_30px_rgba(0,0,0,0.6)] flex z-10 transition-transform duration-1000 ease-in-out origin-left cursor-pointer"
            style={{
              left: "50%",
              transform: currentPage > 1 ? "rotateY(-180deg) translateZ(2px)" : "rotateY(0deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
            onClick={handleNext}
          >
            {/* Right Page (Non-Veg Biryanis Part 1) */}
            <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between relative bg-[#120e0c] rounded-r-3xl">
              <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-l from-transparent to-black/35 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-sans text-[8px] text-luxury-cream/30">Page 2</span>
                <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold">Non-Veg Biryanis</span>
              </div>

              <div className="flex-grow py-6 overflow-y-auto pr-1 select-text">
                {renderDishes(nonVegBiryanis1, currentPage === 1)}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <span className="font-sans text-[8px] text-luxury-cream/40 uppercase tracking-widest font-semibold">T O T Lounge</span>
                <span className="flex items-center gap-1 font-sans text-[9px] uppercase tracking-widest text-luxury-gold">
                  <span>Non-Veg II</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* LEAF 2: NON-VEG BIRYANIS Part 2 [LEFT] / STARTERS & CHINESE [RIGHT] (Page Index 2) */}
          <div 
            className="absolute w-[47%] h-full bg-[#120e0c] rounded-l-3xl shadow-[inset_10px_0_30px_rgba(0,0,0,0.6)] flex z-20 transition-transform duration-1000 ease-in-out origin-right"
            style={{
              right: "50%",
              transform: currentPage >= 2 ? "rotateY(0deg)" : "rotateY(180deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
          >
            {/* Left Page (Non-Veg Biryanis Part 2) */}
            <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between relative border-r border-luxury-gold/5 bg-[#120e0c] rounded-l-3xl">
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-black/35 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold">Non-Veg Biryanis (Cont.)</span>
                <span className="font-sans text-[8px] text-luxury-cream/30">Page 3</span>
              </div>

              <div className="flex-grow py-6 overflow-y-auto pr-1 select-text">
                {renderDishes(nonVegBiryanis2, currentPage === 2)}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <button onClick={handlePrev} className="flex items-center gap-1 font-sans text-[9px] uppercase tracking-widest text-luxury-gold/60 hover:text-luxury-gold transition-colors duration-300 cursor-pointer">
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Non-Veg I</span>
                </button>
                <span className="font-sans text-[8px] text-luxury-cream/40 uppercase tracking-widest font-semibold">T O T Lounge</span>
              </div>
            </div>
          </div>

          <div 
            className="absolute w-[47%] h-full bg-[#120e0c] rounded-r-3xl shadow-[inset_-10px_0_30px_rgba(0,0,0,0.6)] flex z-10 transition-transform duration-1000 ease-in-out origin-left cursor-pointer"
            style={{
              left: "50%",
              transform: currentPage > 2 ? "rotateY(-180deg) translateZ(3px)" : "rotateY(0deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
            onClick={handleNext}
          >
            {/* Right Page (Starters & Chinese) */}
            <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between relative bg-[#120e0c] rounded-r-3xl">
              <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-l from-transparent to-black/35 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-sans text-[8px] text-luxury-cream/30">Page 4</span>
                <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold">Gourmet Starters & Thai</span>
              </div>

              <div className="flex-grow py-6 overflow-y-auto pr-1 select-text">
                {renderDishes(startersChinese, currentPage === 2)}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <span className="font-sans text-[8px] text-luxury-cream/40 uppercase tracking-widest font-semibold">T O T Lounge</span>
                <span className="flex items-center gap-1 font-sans text-[9px] uppercase tracking-widest text-luxury-gold">
                  <span>Platters</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* LEAF 3: CONTINENTAL & GELATOS [LEFT] / BACK COVER [RIGHT] (Page Index 3) */}
          <div 
            className="absolute w-[47%] h-full bg-[#120e0c] rounded-l-3xl shadow-[inset_10px_0_30px_rgba(0,0,0,0.6)] flex z-20 transition-transform duration-1000 ease-in-out origin-right"
            style={{
              right: "50%",
              transform: currentPage >= 3 ? "rotateY(0deg)" : "rotateY(180deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
          >
            {/* Left Page (Continental & Gelato Desserts) */}
            <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between relative border-r border-luxury-gold/5 bg-[#120e0c] rounded-l-3xl">
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-black/35 pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold">Continental & Gelato</span>
                <span className="font-sans text-[8px] text-luxury-cream/30">Page 5</span>
              </div>

              <div className="flex-grow py-6 overflow-y-auto pr-1 select-text">
                {renderDishes(continentalDesserts, currentPage === 3)}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <button onClick={handlePrev} className="flex items-center gap-1 font-sans text-[9px] uppercase tracking-widest text-luxury-gold/60 hover:text-luxury-gold transition-colors duration-300 cursor-pointer">
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Starters</span>
                </button>
                <span className="font-sans text-[8px] text-luxury-cream/40 uppercase tracking-widest font-semibold">T O T Lounge</span>
              </div>
            </div>
          </div>

          <div 
            className="absolute w-[47%] h-full bg-[#120e0c] rounded-r-3xl shadow-[inset_-10px_0_30px_rgba(0,0,0,0.6)] flex z-10 transition-transform duration-1000 ease-in-out origin-left cursor-pointer"
            style={{
              left: "50%",
              transform: currentPage > 3 ? "rotateY(-180deg) translateZ(4px)" : "rotateY(0deg)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d"
            }}
            onClick={handleNext}
          >
            {/* Right Page (Book Back Cover Artwork & Info) */}
            <div className="w-full h-full p-6 sm:p-12 flex flex-col justify-between relative bg-[#0b0806] border-l-4 border-luxury-gold/30 rounded-r-3xl">
              <div className="absolute inset-0 bg-gradient-to-tl from-luxury-black/70 via-transparent to-transparent pointer-events-none" />



              <div className="flex items-center justify-between border-b border-luxury-gold/15 pb-4">
                <span className="font-sans text-[8px] uppercase tracking-widest text-luxury-gold">TOT Lounge</span>
                <span className="font-sans text-[8px] text-luxury-cream/30">Page 6</span>
              </div>

              {/* Dynamic Back-cover details */}
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-luxury-gold/30 shadow-xl p-0.5 mb-2">
                  <img
                    src="https://lh4.googleusercontent.com/-zYCP91aFphQ/AAAAAAAAAAI/AAAAAAAAAAA/EOdmQjo2JnE/s44-p-k-no-ns-nd/photo.jpg"
                    alt="Round Sign Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h4 className="font-serif text-2xl text-luxury-cream leading-tight">Thank You For Dining <br /> With Us.</h4>
                <p className="font-sans text-[10px] text-luxury-cream/60 leading-relaxed max-w-[240px]">
                  F9P4+2WF Manjeera Pipeline Rd, APGOs Coop HSG Society, Hafeezpet, Hyderabad, Telangana 500049
                </p>
                <div className="font-sans text-[9px] uppercase tracking-widest text-luxury-gold/85 border border-luxury-gold/25 px-5 py-2.5 rounded-2xl bg-luxury-black/40">
                  <span className="block font-bold">Operational Hours</span>
                  <span className="block mt-1 font-normal text-luxury-cream/70">Monday - Sunday: 12pm - 1am</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-luxury-gold/15 pt-4">
                <button onClick={handlePrev} className="flex items-center gap-1 font-sans text-[9px] uppercase tracking-widest text-luxury-gold cursor-pointer">
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Desserts</span>
                </button>
                <span className="font-sans text-[8px] text-luxury-cream/40 uppercase tracking-widest">End of Edition</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Book navigation controllers */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 relative z-10 flex items-center justify-center gap-4 pb-4">
        <MagneticButton onClick={handlePrev}>
          <button
            disabled={currentPage === 0}
            className="flex items-center gap-1.5 px-6 py-3 rounded-full border border-white/10 hover:border-luxury-gold/45 text-luxury-cream hover:text-luxury-gold disabled:opacity-30 disabled:cursor-not-allowed bg-luxury-black/30 transition-all duration-300 font-sans text-[10px] uppercase tracking-widest font-bold"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev Page</span>
          </button>
        </MagneticButton>

        <span className="font-sans text-[10px] uppercase tracking-widest text-luxury-cream/40 font-semibold select-none">
          Page {currentPage * 2} of {totalPages * 2}
        </span>

        <MagneticButton onClick={handleNext}>
          <button
            disabled={currentPage === totalPages}
            className="flex items-center gap-1.5 px-6 py-3 rounded-full border border-white/10 hover:border-luxury-gold/45 text-luxury-cream hover:text-luxury-gold disabled:opacity-30 disabled:cursor-not-allowed bg-luxury-black/30 transition-all duration-300 font-sans text-[10px] uppercase tracking-widest font-bold"
          >
            <span>Next Page</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </MagneticButton>
      </div>

    </section>
  );
};
