import { Gift, Phone, Building2 } from "lucide-react";
import { BUSINESS } from "../data";
import { useReveal } from "../hooks/useReveal";

export const BulkOrders = () => {
  const r = useReveal();
  return (
    <section data-testid="bulk-section" className="bg-[#F3E6CC] pb-20 sm:pb-28 pt-4">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={r.ref}
          className={`${r.className} relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E8740C] via-[#C75A05] to-[#7B1E1E] px-7 py-12 sm:p-14 shadow-2xl`}
        >
          <div
            className="absolute -right-10 -top-10 w-64 h-64 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #E4C45A, transparent 70%)" }}
          />
          <div className="relative grid lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 mb-5">
                <Building2 size={16} className="text-[#FBF3E4]" />
                <span className="text-[#FBF3E4] text-xs font-bold tracking-wide uppercase">Bulk Orders &amp; Corporate Gifting</span>
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Diwali hampers, festive boxes &amp; bulk celebrations
              </h2>
              <p className="mt-5 text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl">
                Gifting for your team, clients or a big family function? Estaa creates premium,
                custom-packed dry fruit hampers and assorted mithai boxes at scale — beautifully
                presented and delivered fresh across Bengaluru.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex items-center gap-4">
                <Gift size={34} className="text-[#E4C45A] shrink-0" />
                <p className="text-white text-sm font-medium">Custom branding &amp; packaging for corporate orders</p>
              </div>
              <a
                href={BUSINESS.tel}
                data-testid="bulk-order-btn"
                className="flex items-center justify-center gap-2.5 bg-[#FBF3E4] hover:bg-white text-[#5A1212] px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
              >
                <Phone size={20} /> Enquire for Bulk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
