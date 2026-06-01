import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Review {
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  experience: string;
}

const reviewsData: Review[] = [
  {
    name: "Anirudh G. (Local Guide)",
    role: "Google Reviewer",
    rating: 5,
    comment: "Visited TOT – Talk of the Town today with my friends and honestly, it was a fantastic experience from start to finish. We tried Chicken Fry Piece Biryani, Gobi 65 and Malabar Paratha with veg curry – every item tasted extraordinary. Special shoutout to the owner, who is extremely friendly and welcoming. We had some last-minute changes to our order, and he handled everything smoothly without any hesitation. He’s very open to feedback and genuinely takes great care of customers. The Chicken Fry Piece Biryani was absolutely wonderful, full of flavor and perfectly cooked. The Gobi 65 completely surprised me – very light, crispy, and not oily at all. Amazing food, great service, and a place that truly values its customers.",
    date: "1 week ago",
    experience: "Dinner with Friends"
  },
  {
    name: "Shourya Kondeti",
    role: "Google Reviewer",
    rating: 5,
    comment: "The food's amazing, very comforting and delicious. Staff is very friendly and supportive of the requests we have. The atmosphere is pretty peaceful. All the Best to the Team of TOT!",
    date: "3 days ago",
    experience: "Family Dining"
  },
  {
    name: "Ajith Thaduri",
    role: "Google Reviewer",
    rating: 5,
    comment: "Food was fantastic, Staff is very friendly. Money to value ratio is very high, we loved chicken fry piece biryani.",
    date: "5 days ago",
    experience: "Casual Lunch"
  },
  {
    name: "Debapriya Goswami",
    role: "Google Reviewer",
    rating: 5,
    comment: "Experienced calm soothing atmosphere with really tasty food. Ideal place to spend weekend evenings.",
    date: "1 week ago",
    experience: "Weekend Dining"
  },
  {
    name: "Phani Kumar",
    role: "Google Reviewer",
    rating: 5,
    comment: "Loved the food in ToT. Service is fast and ambience is too good. Nice place to hangout with friends and family.",
    date: "2 weeks ago",
    experience: "Hangout with Friends"
  },
  {
    name: "Night",
    role: "Google Reviewer",
    rating: 5,
    comment: "Tried fried piece biryani .. food was amazing and vibe is refreshing.. overall a beautiful experience.",
    date: "1 month ago",
    experience: "Late Night Cravings"
  },
  {
    name: "Modi Raj",
    role: "Google Reviewer",
    rating: 5,
    comment: "Nice ambience and delicious food. Highly recommended for couples and families alike.",
    date: "2 months ago",
    experience: "Dinner Outing"
  },
  {
    name: "K. Vivek Vardhan Reddy",
    role: "Google Reviewer",
    rating: 5,
    comment: "Very peaceful dine-in lounge at Hafeezpet. The food taste is excellent and service is top-notch.",
    date: "3 weeks ago",
    experience: "Business Dinner"
  },
  {
    name: "Md Razak",
    role: "Google Reviewer",
    rating: 5,
    comment: "Everything is good, outstanding service and delicious multi-cuisine food.",
    date: "4 days ago",
    experience: "Friends Get-together"
  }
];


export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? reviewsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === reviewsData.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const activeReview = reviewsData[activeIndex];

  return (
    <div className="relative w-full max-w-4xl mx-auto py-10 px-4">
      {/* Curved glowing lights behind reviews */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-luxury-amber/10 blur-3xl rounded-full pointer-events-none" />

      {/* Quote Icon Accent */}
      <div className="absolute top-0 left-6 text-luxury-gold/15 select-none pointer-events-none">
        <Quote className="w-20 h-20 rotate-180" />
      </div>

      {/* Glassmorphic Carousel Card */}
      <div className="relative min-h-[280px] sm:min-h-[220px] rounded-3xl glassmorphism-gold border border-white/10 shadow-2xl p-6 sm:p-10 backdrop-blur-2xl flex flex-col justify-between overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Stars & Tag */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-luxury-gold stroke-luxury-gold drop-shadow-[0_0_4px_#d4af37]"
                  />
                ))}
              </div>
              <span className="text-[10px] uppercase font-sans tracking-widest text-luxury-gold bg-luxury-gold/10 border border-luxury-gold/20 px-2.5 py-1 rounded-full">
                {activeReview.experience}
              </span>
            </div>

            {/* Comment */}
            <p className="font-sans text-sm sm:text-base leading-relaxed text-luxury-cream/90 italic">
              "{activeReview.comment}"
            </p>

            {/* Profile Detail */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div>
                <h4 className="font-serif text-lg text-luxury-gold leading-tight">
                  {activeReview.name}
                </h4>
                <p className="font-sans text-[10px] uppercase tracking-widest text-luxury-cream/50 mt-1">
                  {activeReview.role}
                </p>
              </div>
              <span className="font-sans text-[10px] text-luxury-cream/40 uppercase tracking-widest">
                {activeReview.date}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 flex items-center gap-2 z-10">
          <button
            onClick={handlePrev}
            className="p-1.5 sm:p-2 rounded-full border border-white/10 hover:border-luxury-gold/40 text-luxury-cream hover:text-luxury-gold bg-luxury-black/30 hover:bg-luxury-gold/5 transition-all duration-300 focus:outline-none"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 sm:p-2 rounded-full border border-white/10 hover:border-luxury-gold/40 text-luxury-cream hover:text-luxury-gold bg-luxury-black/30 hover:bg-luxury-gold/5 transition-all duration-300 focus:outline-none"
            aria-label="Next review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center items-center gap-2.5 mt-6">
        {reviewsData.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > activeIndex ? 1 : -1);
              setActiveIndex(index);
            }}
            className={`h-1.5 rounded-full transition-all duration-500 focus:outline-none ${
              index === activeIndex
                ? "w-8 bg-luxury-gold shadow-[0_0_8px_#d4af37]"
                : "w-1.5 bg-white/20 hover:bg-white/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
