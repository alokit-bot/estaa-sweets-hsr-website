import { Droplet, ShieldCheck, BookOpen, Star, Clock, Store } from "lucide-react";
import { WHY } from "../data";
import { useReveal } from "../hooks/useReveal";

const ICONS = [Droplet, ShieldCheck, BookOpen, Star, Clock, Store];

export const WhyEstaa = () => {
  const head = useReveal();
  return (
    <section id="why" data-testid="why-section" className="bg-[#5A1212] py-20 sm:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(circle, #E4C45A 1.5px, transparent 2px)", backgroundSize: "26px 26px" }}
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto`}>
          <span className="text-[#E4C45A] font-bold tracking-[0.2em] text-sm uppercase">Why Estaa</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#FBF3E4] mt-3">
            The Estaa promise
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY.map((w, i) => (
            <WhyCard key={w.title} item={w} Icon={ICONS[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyCard = ({ item, Icon, index }) => {
  const r = useReveal();
  return (
    <div
      ref={r.ref}
      className={`${r.className} card-lift bg-[#FBF3E4]/[0.06] border border-[#E4C45A]/20 backdrop-blur-sm rounded-2xl p-7`}
      style={{ animationDelay: `${index * 80}ms` }}
      data-testid={`why-card-${index}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-[#E8740C] flex items-center justify-center shadow-lg">
        <Icon size={26} className="text-white" />
      </div>
      <h3 className="mt-5 font-display font-bold text-xl text-[#FBF3E4]">{item.title}</h3>
      <p className="mt-2 text-[#FBF3E4]/70 text-sm leading-relaxed">{item.desc}</p>
    </div>
  );
};
