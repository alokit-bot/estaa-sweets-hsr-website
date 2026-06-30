import { Phone, MapPin, Star } from "lucide-react";
import { BUSINESS } from "../data";

const HERO_IMG =
  "https://static.prod-images.emergentagent.com/jobs/estaa-sweets-hsr-20260630/images/b0cfc8c355a6d6ac651b0900287f71156bb484d7fc8d1f7de9e3e8c3a5f6ff0d.png";

export const Hero = () => {
  return (
    <section id="top" data-testid="hero-section" className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#3a0c0c]/95 via-[#5A1212]/80 to-[#5A1212]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#3a0c0c] via-transparent to-[#5A1212]/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#E4C45A]/15 border border-[#E4C45A]/40 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 reveal in-view">
            <Star size={15} className="fill-[#E4C45A] text-[#E4C45A]" />
            <span className="text-[#FBF3E4] text-xs sm:text-sm font-semibold tracking-wide">
              {BUSINESS.rating}★ · {BUSINESS.reviewCount} Google Reviews · HSR Layout
            </span>
          </div>

          <h1 className="font-display font-black text-[#FBF3E4] text-4xl sm:text-5xl lg:text-7xl leading-[1.05] text-shadow-warm">
            Estaa <span className="gold-shimmer">Sweets</span>
          </h1>
          <p className="mt-3 font-display italic text-xl sm:text-2xl lg:text-3xl text-[#E4C45A] text-shadow-warm">
            {BUSINESS.tagline}
          </p>

          <p className="mt-6 text-[#FBF3E4]/85 text-base sm:text-lg leading-relaxed max-w-xl">
            Authentic Andhra Pootharekulu, motichur laddu &amp; a full range of traditional
            mithai, namkeen, chaat and gifting hampers — handcrafted in pure ghee with no
            preservatives.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={BUSINESS.tel}
              data-testid="hero-order-btn"
              className="group flex items-center justify-center gap-2.5 bg-[#E8740C] hover:bg-[#C75A05] text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-black/30"
            >
              <Phone size={20} className="group-hover:rotate-12 transition-transform" /> Order Now
            </a>
            <a
              href={BUSINESS.maps}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-directions-btn"
              className="flex items-center justify-center gap-2.5 bg-[#FBF3E4]/10 hover:bg-[#FBF3E4]/20 border border-[#FBF3E4]/30 backdrop-blur-sm text-[#FBF3E4] px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              <MapPin size={20} /> Get Directions
            </a>
          </div>

          <p className="mt-6 text-[#FBF3E4]/70 text-sm">
            Open daily · {BUSINESS.hours}
          </p>
        </div>
      </div>
    </section>
  );
};
