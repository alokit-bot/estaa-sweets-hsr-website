import { Star, Quote } from "lucide-react";
import { REVIEWS, BUSINESS } from "../data";
import { useReveal } from "../hooks/useReveal";

export const Reviews = () => {
  const head = useReveal();
  return (
    <section id="reviews" data-testid="reviews-section" className="bg-[#F3E6CC] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto`}>
          <span className="text-[#E8740C] font-bold tracking-[0.2em] text-sm uppercase">Customer Love</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#5A1212] mt-3">
            Rated {BUSINESS.rating}★ by {BUSINESS.reviewCount}+ families
          </h2>
          <div className="mt-4 flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} className="fill-[#E8740C] text-[#E8740C]" />
            ))}
          </div>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {REVIEWS.map((rv, i) => (
            <ReviewCard key={rv.name} item={rv} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ item, index }) => {
  const r = useReveal();
  return (
    <div
      ref={r.ref}
      className={`${r.className} card-lift relative bg-[#FBF3E4] rounded-2xl p-7 sm:p-8 shadow-md border border-[#5A1212]/5`}
      style={{ animationDelay: `${index * 80}ms` }}
      data-testid={`review-card-${index}`}
    >
      <Quote size={40} className="text-[#E8740C]/20 absolute top-6 right-6" />
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="fill-[#E8740C] text-[#E8740C]" />
        ))}
      </div>
      <p className="text-[#2A1410]/85 text-base leading-relaxed relative z-10">"{item.text}"</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[#5A1212] text-[#E4C45A] flex items-center justify-center font-display font-bold text-lg">
          {item.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-[#5A1212]">{item.name}</p>
          <p className="text-xs text-[#E8740C] font-semibold uppercase tracking-wide">{item.occasion}</p>
        </div>
      </div>
    </div>
  );
};
