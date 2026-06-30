import { Phone, MapPin, Facebook, Instagram, Star } from "lucide-react";
import { BUSINESS } from "../data";

export const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-[#3a0c0c] text-[#FBF3E4] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display font-black">Estaa</span>
              <span className="text-2xl font-display font-light text-[#E4C45A]">Sweets</span>
            </div>
            <p className="mt-4 text-[#FBF3E4]/65 text-sm leading-relaxed">
              {BUSINESS.tagline}. Handcrafted in pure ghee, no preservatives — rooted in Andhra tradition.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 bg-[#FBF3E4]/10 rounded-full px-4 py-1.5">
              <Star size={14} className="fill-[#E4C45A] text-[#E4C45A]" />
              <span className="text-sm font-semibold">{BUSINESS.rating}★ · {BUSINESS.reviewCount} reviews</span>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg text-[#E4C45A]">Visit Us</h4>
            <p className="mt-4 text-[#FBF3E4]/65 text-sm leading-relaxed">{BUSINESS.address}</p>
            <a href={BUSINESS.maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[#FBF3E4]/80 hover:text-[#E4C45A] text-sm">
              <MapPin size={15} /> Open in Maps
            </a>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg text-[#E4C45A]">Contact</h4>
            <a href={BUSINESS.tel} className="mt-4 flex items-center gap-2 text-[#FBF3E4]/80 hover:text-[#E4C45A] text-sm">
              <Phone size={15} /> {BUSINESS.phone}
            </a>
            <p className="mt-3 text-[#FBF3E4]/65 text-sm">Open daily · {BUSINESS.hours}</p>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg text-[#E4C45A]">Find Us On</h4>
            <div className="mt-4 flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  className="w-10 h-10 rounded-full bg-[#FBF3E4]/10 hover:bg-[#E8740C] flex items-center justify-center transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="mt-4 text-[#FBF3E4]/55 text-xs">Also on Swiggy, Zomato, MagicPin &amp; JustDial</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FBF3E4]/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[#FBF3E4]/50 text-sm">© {new Date().getFullYear()} Estaa Sweets, HSR Layout. All rights reserved.</p>
          <p className="text-[#FBF3E4]/50 text-sm">Handcrafted with ♥ in Bengaluru</p>
        </div>
      </div>
    </footer>
  );
};
