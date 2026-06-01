import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuItem {
  name: string;
  price: string;
  singlePrice?: string;
  fullPrice?: string;
  familyPrice?: string;
  jumboPrice?: string;
  description: string;
  tag?: string;
  image: string;
}

interface MenuCategories {
  [key: string]: MenuItem[];
}

const menuData: MenuCategories = {
  starters: [
    {
      name: "Crispy Chicken Popcorn",
      price: "₹229",
      description: "Golden-brown, crispy chicken bites seasoned with gourmet house spices, served with a velvety garlic cream dip.",
      tag: "Customer Favorite",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600"
    },
    {
      name: "TOT Signature Lollipop",
      price: "₹259",
      description: "Tender chicken drumettes prepared lollipops style, deep-fried to crisp perfection and glazed in spicy sweet-chili oil.",
      tag: "Chef Special",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600"
    },
    {
      name: "Paneer Majestic",
      price: "₹249",
      description: "Stir-fried soft cottage cheese strips cooked in spiced buttermilk, infused with curry leaves, dry red chillies, and ginger.",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=600"
    }
  ],
  "main course": [
    {
      name: "TOT Special Biryani",
      price: "₹299",
      fullPrice: "₹299",
      description: "Chef's signature fragrant basmati rice slow-dum steamed with mace, saffron, and tender herb-infused boneless meat.",
      tag: "Signature",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600"
    },
    {
      name: "Chicken Dum Biryani",
      price: "₹249",
      singlePrice: "₹149",
      fullPrice: "₹249",
      familyPrice: "₹549",
      jumboPrice: "₹699",
      description: "Authentic Hyderabadi layered basmati rice and marinated chicken slow-cooked under dum sealing, served with spicy salan and raita.",
      tag: "Best Seller",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600"
    },
    {
      name: "Mutton Dum Biryani",
      price: "₹369",
      singlePrice: "₹269",
      fullPrice: "₹369",
      familyPrice: "₹599",
      jumboPrice: "₹799",
      description: "Aromatic basmati rice cooked with melt-in-the-mouth slow-cooked baby goat meat, cardamoms, and caramelized shallots.",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600"
    },
    {
      name: "Paneer Kaju Biryani",
      price: "₹279",
      singlePrice: "₹199",
      fullPrice: "₹279",
      familyPrice: "₹549",
      description: "Rich layered vegetarian biryani cooked with crisp pan-seared paneer cubes and golden roasted cashews.",
      image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?q=80&w=600"
    }
  ],
  chinese: [
    {
      name: "Spicy Chicken Thai",
      price: "₹299",
      description: "Succulent cubes of chicken wok-tossed in traditional fiery Thai red chili paste, fresh bell peppers, and wild galangal.",
      tag: "Highly Spiced",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=600"
    },
    {
      name: "Thai Fried Rice",
      price: "₹249",
      description: "Fragrant stir-fried jasmine rice cooked with holy basil, spring garlic, wild chillies, and a squeeze of fresh lime juice.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600"
    },
    {
      name: "Gobi Manchurian",
      price: "₹219",
      description: "Crispy cauliflower florets stir-fried in a rich soy-ginger-garlic dark reduction with diced red onions.",
      image: "https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=600"
    }
  ],
  continental: [
    {
      name: "TOT Classic Sizzler",
      price: "₹379",
      description: "Sizzling platter featuring iron-seared protein steak, buttery garlic herb rice, char-grilled greens, and dark peppercorn glaze.",
      tag: "Sizzler Special",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600"
    },
    {
      name: "Alfredo Cream Pasta",
      price: "₹289",
      description: "Penne pasta sautéed in rich cream sauce loaded with fresh grated parmesan, sundried black olives, and garden basil.",
      image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600"
    }
  ],
  desserts: [
    {
      name: "TOT Tres Leches",
      price: "₹189",
      description: "Exquisite rich sponge cake steeped in three decadent milks, crowned with fresh whipped cream and vanilla dust.",
      tag: "Signature Dessert",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=600"
    },
    {
      name: "Saffron Double Ka Meetha",
      price: "₹149",
      description: "Traditional Hyderabadi ghee-fried bread pudding soaked in warm cardamom syrup, topped with rich malai and silver leaves.",
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600"
    }
  ],
  beverages: [
    {
      name: "Sunset Amber Mocktail",
      price: "₹139",
      description: "Refreshing cold cooler with muddled mint leaves, fresh lime wheels, sparkling tonic, and muddled sweet orange pulp.",
      tag: "Lounge Hit",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600"
    },
    {
      name: "Espresso Gold Blend",
      price: "₹159",
      description: "Rich double-shot dark espresso sweetened with smooth condensed milk, shaken over ice, topped with edible gold sparkles.",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600"
    }
  ]
};

const categories = [
  { id: "main course", label: "Main Course" },
  { id: "starters", label: "Starters" },
  { id: "chinese", label: "Chinese" },
  { id: "continental", label: "Continental" },
  { id: "desserts", label: "Desserts" },
  { id: "beverages", label: "Beverages" }
];

export const FeaturedMenu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("main course");

  return (
    <section
      id="menu"
      className="relative w-full py-24 sm:py-32 bg-luxury-dark overflow-hidden border-t border-white/5"
    >
      {/* Background visual components */}
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.03] pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-luxury-amber/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
            <span className="font-sans text-xs uppercase tracking-[0.25em] font-medium text-luxury-gold">
              Exquisite Selection
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-luxury-cream">
            Explore Our Culinary <span className="italic text-luxury-gold">Masterpieces.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-luxury-cream/50 mt-4 max-w-md mx-auto">
            Browse through our authentic Hyderabadi Biryanis, sizzling platters, and premium starters curated by our Master Chefs.
          </p>
        </div>

        {/* Dynamic Category Navigation Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-16 max-w-4xl mx-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 focus:outline-none border active:scale-95 ${
                  isActive
                    ? "bg-luxury-gold border-luxury-gold text-luxury-black shadow-lg shadow-luxury-gold/15"
                    : "bg-luxury-black/35 hover:bg-luxury-black/60 border-white/10 hover:border-luxury-gold/30 text-luxury-cream/80 hover:text-luxury-gold"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {menuData[activeCategory].map((item, index) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl glassmorphism border border-white/5 hover:border-luxury-gold/20 shadow-xl hover:shadow-2xl overflow-hidden transition-all duration-500 backdrop-blur-md flex flex-col sm:flex-row h-auto sm:h-[180px]"
              >
                {/* Photo Left/Top */}
                <div className="relative w-full sm:w-[40%] h-[160px] sm:h-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-luxury-black/40 pointer-events-none" />
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-luxury-gold text-luxury-black font-sans text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Details Right/Bottom */}
                <div className="p-6 sm:w-[60%] flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-xl sm:text-2xl text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="font-sans text-base font-bold text-luxury-gold whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] sm:text-xs text-luxury-cream/60 leading-relaxed mt-2 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing Tiers Table (if Biryani with Multi Sizes) */}
                  {activeCategory === "main course" && (item.singlePrice || item.familyPrice) && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-4 pt-3 border-t border-white/5 font-sans text-[9px] uppercase tracking-widest text-luxury-cream/45">
                      {item.singlePrice && (
                        <span>Sgl: <strong className="text-luxury-gold font-bold">{item.singlePrice}</strong></span>
                      )}
                      {item.fullPrice && (
                        <span>Fll: <strong className="text-luxury-gold font-bold">{item.fullPrice}</strong></span>
                      )}
                      {item.familyPrice && (
                        <span>Fam: <strong className="text-luxury-gold font-bold">{item.familyPrice}</strong></span>
                      )}
                      {item.jumboPrice && (
                        <span>Jmb: <strong className="text-luxury-gold font-bold">{item.jumboPrice}</strong></span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
