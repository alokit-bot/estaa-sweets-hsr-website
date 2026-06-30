import { Phone, Sparkles } from "lucide-react";
import { BUSINESS, SPECIALTIES } from "../data";
import { useReveal } from "../hooks/useReveal";

const POOTHA_IMG =
  "https://static.prod-images.emergentagent.com/jobs/estaa-sweets-hsr-20260630/images/7a1efafd058b7bfa32774cc5ea8e18002a87cfbc4858cfaf3c0d98e56abe5061.png";

export const Specialties = () => {
  const head = useReveal();
  const star = useReveal();
  return (
    <section id="specialties" data-testid="specialties-section" className="bg-[#F3E6CC] py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto`}>
          <span className="text-[#E8740C] font-bold tracking-[0.2em] text-sm uppercase">Our Specialties</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#5A1212] mt-3">
            Handcrafted with heart
          </h2>
          <p className="mt-4 text-[#2A1410]/70 text-base sm:text-lg">
            From our house-famous Pootharekulu to a full counter of mithai, savouries and gifting.
          </p>
        </div>

        {/* Pootharekulu highlight */}
        <div ref={star.ref} className={`${star.className} mt-14 grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl bg-[#5A1212]`}>
          <div className="img-zoom-wrap overflow-hidden">
            <img src={POOTHA_IMG} alt="Andhra Pootharekulu" className="img-zoom w-full h-72 lg:h-full object-cover" />
          </div>
          <div className="p-8 sm:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-[#E4C45A]/15 border border-[#E4C45A]/40 rounded-full px-4 py-1.5 w-fit mb-5">
              <Sparkles size={15} className="text-[#E4C45A]" />
              <span className="text-[#E4C45A] text-xs font-bold tracking-wide uppercase">House Specialty</span>
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl text-[#FBF3E4]">
              Andhra Pootharekulu
            </h3>
            <p className="mt-4 text-[#FBF3E4]/80 text-base sm:text-lg leading-relaxed">
              The legendary "paper sweet" of Andhra — gossamer-thin sheets of rice starch, layered
              with jaggery, premium dry fruits and lashings of pure ghee. A delicate art form,
              folded by hand, that quite literally melts on your tongue.
            </p>
            <a
              href={BUSINESS.tel}
              data-testid="pootharekulu-order-btn"
              className="mt-7 inline-flex items-center gap-2 bg-[#E8740C] hover:bg-[#C75A05] text-white px-7 py-3.5 rounded-full font-bold w-fit transition-all hover:scale-105"
            >
              <Phone size={18} /> Order Pootharekulu
            </a>
          </div>
        </div>

        {/* Full range grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTIES.map((s, i) => (
            <Card key={s.name} item={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Card = ({ item, index }) => {
  const r = useReveal();
  return (
    <div
      ref={r.ref}
      className={`${r.className} card-lift img-zoom-wrap bg-[#FBF3E4] rounded-2xl overflow-hidden shadow-md`}
      style={{ animationDelay: `${index * 80}ms` }}
      data-testid={`specialty-card-${index}`}
    >
      <div className="relative h-52 overflow-hidden">
        <img src={item.img} alt={item.name} className="img-zoom w-full h-full object-cover" />
        <span className="absolute top-4 left-4 bg-[#5A1212]/90 text-[#E4C45A] text-xs font-bold px-3 py-1 rounded-full tracking-wide">
          {item.tag}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display font-bold text-xl text-[#5A1212]">{item.name}</h3>
        <p className="mt-2 text-[#2A1410]/70 text-sm leading-relaxed">{item.desc}</p>
      </div>
    </div>
  );
};
