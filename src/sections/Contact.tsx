import React, { useState } from "react";
import { Phone, Calendar, Clock, Users, MessageSquare, MapPin, Send } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "19:00",
    requests: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      // Build WhatsApp message format
      const formattedText = `Hi TOT Talk of the Town! I would like to reserve a table:
• Name: ${formData.name}
• Phone: ${formData.phone}
• Guests: ${formData.guests} person(s)
• Date: ${formData.date}
• Time: ${formData.time}
${formData.requests ? `• Special Requests: ${formData.requests}` : ""}`;

      const encodedText = encodeURIComponent(formattedText);
      const whatsappUrl = `https://wa.me/+918122404753?text=${encodedText}`;
      
      // Open in a new tab
      window.open(whatsappUrl, "_blank");
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 bg-luxury-dark overflow-hidden border-t border-white/5"
    >
      {/* Background visual components */}
      <div className="absolute inset-0 grid-bg-overlay opacity-[0.03] pointer-events-none" />
      <div className="absolute top-[10%] left-[-15%] w-[450px] h-[450px] bg-luxury-gold/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[400px] h-[400px] bg-luxury-amber/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shadow-[0_0_6px_#d4af37]" />
            <span className="font-sans text-xs uppercase tracking-[0.25em] font-medium text-luxury-gold">
              Reservations
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-luxury-cream">
            Secure Your Culinary <span className="italic text-luxury-gold">Experience.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-luxury-cream/50 mt-4 max-w-md mx-auto">
            Book your table instantly. Fill out the details below to submit your request directly to our lounge desk via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          
          {/* Reservation Booking Form - 7 Cols */}
          <div className="lg:col-span-7 rounded-3xl glassmorphism border border-white/10 shadow-2xl p-6 sm:p-10 backdrop-blur-2xl">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {/* Name & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full bg-luxury-black/40 border border-white/10 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-sm text-luxury-cream placeholder-luxury-cream/30 focus:outline-none transition-all duration-300 font-sans"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-luxury-black/40 border border-white/10 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-sm text-luxury-cream placeholder-luxury-cream/30 focus:outline-none transition-all duration-300 font-sans"
                  />
                </div>
              </div>

              {/* Guests, Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="guests" className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-luxury-gold/60" />
                    <span>Guests</span>
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full bg-luxury-black/40 border border-white/10 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none transition-all duration-300 font-sans cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map(num => (
                      <option key={num} value={num} className="bg-luxury-dark text-luxury-cream">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="date" className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-luxury-gold/60" />
                    <span>Date</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-luxury-black/40 border border-white/10 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none transition-all duration-300 font-sans cursor-pointer"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="time" className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-luxury-gold/60" />
                    <span>Time</span>
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full bg-luxury-black/40 border border-white/10 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-sm text-luxury-cream focus:outline-none transition-all duration-300 font-sans cursor-pointer"
                  />
                </div>
              </div>

              {/* Special Requests */}
              <div className="flex flex-col gap-2">
                <label htmlFor="requests" className="font-sans text-[10px] uppercase tracking-widest text-luxury-gold font-bold flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-luxury-gold/60" />
                  <span>Special Requests</span>
                </label>
                <textarea
                  id="requests"
                  name="requests"
                  rows={3}
                  value={formData.requests}
                  onChange={handleInputChange}
                  placeholder="E.g., high-chair for a kid, birthday celebration, quiet table..."
                  className="w-full bg-luxury-black/40 border border-white/10 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-sm text-luxury-cream placeholder-luxury-cream/30 focus:outline-none transition-all duration-300 font-sans resize-none"
                />
              </div>

              {/* Submit CTA Button */}
              <div className="pt-2 text-center sm:text-left">
                <MagneticButton className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-10 py-4 rounded-full bg-luxury-gold hover:bg-luxury-goldLight text-luxury-black font-sans font-bold text-xs uppercase tracking-widest shadow-xl hover:shadow-luxury-gold/20 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    )}
                    <span>Book via WhatsApp</span>
                  </button>
                </MagneticButton>
              </div>

            </form>
          </div>

          {/* Quick Info & Maps Embed - 5 Cols */}
          <div className="lg:col-span-5 space-y-8">
            {/* Contact details Card */}
            <div className="rounded-3xl glassmorphism border border-white/10 shadow-2xl p-6 sm:p-8 backdrop-blur-2xl space-y-6">
              <h3 className="font-serif text-2xl text-luxury-cream">Lounge Information</h3>
              
              <div className="space-y-4 font-sans text-xs sm:text-sm">
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-bold text-luxury-cream uppercase tracking-widest text-[10px]">Location Address</h5>
                    <p className="text-luxury-cream/65 leading-relaxed mt-1">
                      F9P4+2WF Manjeera Pipeline Rd, APGOs Coop HSG Society, Hafeezpet, Hyderabad, Telangana 500049
                    </p>
                  </div>
                </div>

                {/* Working hours */}
                <div className="flex items-start gap-3.5">
                  <Clock className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-bold text-luxury-cream uppercase tracking-widest text-[10px]">Operational Hours</h5>
                    <p className="text-luxury-cream/65 leading-relaxed mt-1">
                      Monday - Sunday: 12:00 PM – 1:00 AM <br />
                      <span className="text-[10px] text-luxury-gold">Open late nights</span>
                    </p>
                  </div>
                </div>

                {/* Call details */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-bold text-luxury-cream uppercase tracking-widest text-[10px]">Phone Line</h5>
                    <a href="tel:918122404753" className="text-luxury-gold hover:text-luxury-cream font-bold transition-colors duration-300 mt-1 block">
                      +91 8122404753
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Dark Theme Google Maps */}
            <div className="rounded-3xl border border-white/10 overflow-hidden shadow-2xl h-[280px] relative group bg-luxury-black">
              {/* Clever CSS Filters invert(90%) hue-rotate(180deg) contrast(120%) to dark-theme Google maps */}
              <iframe
                title="TOT Talk of the Town Google Maps Location"
                src="https://maps.google.com/maps?q=APGOs%20Coop%20HSG%20Society,%20Hafeezpet,%20Hyderabad,%20Telangana%20500049&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(90%) hue-rotate(180deg) contrast(110%) brightness(95%)",
                  WebkitFilter: "invert(90%) hue-rotate(180deg) contrast(110%) brightness(95%)"
                }}
                allowFullScreen
                loading="lazy"
                aria-hidden="false"
                tabIndex={0}
              />
              {/* Frame glow on map hover */}
              <div className="absolute inset-0 border border-luxury-gold/0 group-hover:border-luxury-gold/30 rounded-3xl pointer-events-none transition-all duration-500" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
