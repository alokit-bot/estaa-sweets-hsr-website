import { MapPin, Star } from "lucide-react";
import { OUTLETS, BUSINESS } from "../data";
import { useReveal } from "../hooks/useReveal";

export const Outlets = () => {
  const head = useReveal();
  return (
    <section id="outlets" data-testid="outlets-section" className="bg-[#FBF3E4] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto`}>
          <span className="text-[#E8740C] font-bold tracking-[0.2em] text-sm uppercase">Our Outlets</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#5A1212] mt-3">
            Five sweet spots across Bengaluru
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUTLETS.map((o, i) => (
            <OutletCard key={o.name} item={o} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const OutletCard = ({ item, index }) => {
  const r = useReveal();
  return (
    <div
      ref={r.ref}
      className={`${r.className} card-lift relative rounded-2xl p-7 border ${
        item.flagship
          ? "bg-[#5A1212] border-[#E4C45A]/40"
          : "bg-white border-[#5A1212]/10"
      }`}
      style={{ animationDelay: `${index * 70}ms` }}
      data-testid={`outlet-card-${index}`}
    >
      {item.flagship && (
        <span className="absolute top-5 right-5 inline-flex items-center gap-1 bg-[#E8740C] text-white text-xs font-bold px-3 py-1 rounded-full">
          <Star size={12} className="fill-white" /> Flagship
        </span>
      )}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.flagship ? "bg-[#E4C45A]/15" : "bg-[#E8740C]/10"}`}>
        <MapPin size={24} className={item.flagship ? "text-[#E4C45A]" : "text-[#E8740C]"} />
      </div>
      <h3 className={`mt-5 font-display font-bold text-2xl ${item.flagship ? "text-[#FBF3E4]" : "text-[#5A1212]"}`}>
        {item.name}
      </h3>
      <p className={`mt-2 text-sm leading-relaxed ${item.flagship ? "text-[#FBF3E4]/70" : "text-[#2A1410]/65"}`}>
        {item.note}
      </p>
      {item.flagship && (
        <a
          href={BUSINESS.maps}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="outlet-flagship-maps"
          className="mt-5 inline-flex items-center gap-1.5 text-[#E4C45A] font-semibold text-sm hover:gap-2.5 transition-all"
        >
          View on Google Maps <span aria-hidden>→</span>
        </a>
      )}
    </div>
  );
};
