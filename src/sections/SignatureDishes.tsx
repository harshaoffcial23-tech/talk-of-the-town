import { Sparkles } from "lucide-react";

interface SignatureDish {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  details: string[];
  image: string;
}

const signatureDishes: SignatureDish[] = [
  {
    id: "01",
    name: "Spicy Chicken Thai",
    category: "Signature Chinese-Thai Fusion",
    price: "₹299",
    description: "A fiery blend of stir-fried organic chicken cubes tossed with authentic lemongrass, wild galangal, sweet basil, and a concentrated reduction of red Thai chillies.",
    details: ["House Ground Spices", "Stir-Fried in Wok", "Traditional Herbs"],
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800"
  },
  {
    id: "02",
    name: "Aromatic Thai Fried Rice",
    category: "Gourmet Rice Selection",
    price: "₹249",
    description: "Premium long-grain Jasmine rice wok-tossed with fresh ginger-garlic extracts, holy basil leaves, farm-picked spring onions, bell peppers, and signature wok sauce.",
    details: ["Jasmine Long Grain", "Wok Tossed", "Basil Infused"],
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800"
  },
  {
    id: "03",
    name: "TOT Classic Sizzler",
    category: "Signature Platter Showcase",
    price: "₹379",
    description: "Iron-griddle seared fresh paneer or chicken fillet steaks, accompanied by buttery garden herb rice, glazed French beans, steamed butter carrots, and a sizzling dark black peppercorn reduction.",
    details: ["Sizzling Platter", "Black Pepper Gravy", "Glazed Veggies"],
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800"
  },
  {
    id: "04",
    name: "Continental Specials",
    category: "Gourmet European Pastas",
    price: "₹289",
    description: "Delicate penne pasta tossed in hand-grated fresh Parmesan Alfredo cream, infused with sundried Mediterranean black olives, cherry tomatoes, and extra virgin green olive oils.",
    details: ["Alfredo Cream Sauce", "Imported Parmesan", "Sundried Olives"],
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800"
  },
  {
    id: "05",
    name: "Exquisite Tres Leches",
    category: "Signature Patisserie",
    price: "₹189",
    description: "Decadently soft, sponge-infused vanilla cake saturated in a secret recipe blend of three premium sweet milks, topped with vanilla whipped clouds, and dusted with ground cardamom.",
    details: ["Three Milks Soaked", "Whipped Cream clouds", "Saffron Cardamom dust"],
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800"
  }
];

export const SignatureDishes: React.FC = () => {
  return (
    <section
      id="signatures"
      className="relative w-full py-24 sm:py-32 bg-luxury-black overflow-hidden border-t border-white/5"
    >
      {/* Visual background enhancements */}
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.02] pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[380px] h-[380px] bg-luxury-amber/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] font-medium text-luxury-gold">
                The Chef's Gallery
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-luxury-cream">
              Signature Creations <br />
              <span className="italic text-luxury-gold">Of Exquisite Artistry.</span>
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-luxury-cream/50 max-w-sm leading-relaxed">
            Our crown jewels. Carefully engineered flavor profiles, representing years of research, custom ingredient blends, and passion.
          </p>
        </div>

        {/* Dynamic Showcase List */}
        <div className="space-y-24 sm:space-y-36">
          {signatureDishes.map((dish, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={dish.id}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                
                {/* Visual Image Block with gold lighting border */}
                <div className="w-full lg:w-1/2 relative group">
                  {/* Subtle pulsing background amber border glow */}
                  <div className="absolute inset-0 bg-luxury-gold/5 rounded-3xl blur-lg group-hover:bg-luxury-gold/15 transition-all duration-700" />
                  
                  {/* Image wrapper */}
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/5 group-hover:border-luxury-gold/30 transition-all duration-700 backdrop-blur-sm">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[12s] ease-out"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/50 via-transparent to-transparent pointer-events-none" />

                    {/* Numeric watermark identifier */}
                    <div className="absolute top-6 left-6 font-serif text-[120px] leading-none text-stroke-gold select-none opacity-40 group-hover:opacity-65 transition-opacity duration-500 font-bold">
                      {dish.id}
                    </div>
                  </div>
                </div>

                {/* Text Description Block */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  {/* Dish Category Header */}
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-semibold text-luxury-gold flex items-center gap-2 mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{dish.category}</span>
                  </span>

                  {/* Editorial Layout Header with Split Typo */}
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-none text-luxury-cream mb-6 flex flex-col gap-1.5">
                    <span>{dish.name}</span>
                    <span className="font-sans text-lg sm:text-xl font-bold text-luxury-gold/80 italic tracking-wider mt-1 block">
                      {dish.price}
                    </span>
                  </h3>

                  {/* Descriptive narrative */}
                  <p className="font-sans text-sm sm:text-base text-luxury-cream/70 leading-relaxed mb-8">
                    {dish.description}
                  </p>

                  {/* Bullet Spec Checklist */}
                  <div className="flex flex-wrap gap-x-6 gap-y-3 font-sans text-[10px] sm:text-xs uppercase tracking-widest text-luxury-cream/50 pt-6 border-t border-white/5">
                    {dish.details.map((detail) => (
                      <div key={detail} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
