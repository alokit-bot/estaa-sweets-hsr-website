import { Phone, MapPin, Clock, Navigation } from "lucide-react";
import { BUSINESS } from "../data";
import { useReveal } from "../hooks/useReveal";

export const Visit = () => {
  const a = useReveal();
  const b = useReveal();
  return (
    <section id="visit" data-testid="visit-section" className="bg-[#5A1212] py-20 sm:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(circle, #E4C45A 1.5px, transparent 2px)", backgroundSize: "26px 26px" }}
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div ref={a.ref} className={a.className}>
          <span className="text-[#E4C45A] font-bold tracking-[0.2em] text-sm uppercase">Order / Visit Us</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#FBF3E4] mt-3 leading-tight">
            Come say hello at HSR Layout
          </h2>

          <div className="mt-8 space-y-5">
            <Row icon={MapPin}>
              <p className="text-[#FBF3E4] font-semibold">Address</p>
              <p className="text-[#FBF3E4]/75 text-sm mt-0.5">{BUSINESS.address}</p>
            </Row>
            <Row icon={Clock}>
              <p className="text-[#FBF3E4] font-semibold">Open Daily</p>
              <p className="text-[#FBF3E4]/75 text-sm mt-0.5">{BUSINESS.hours}</p>
            </Row>
            <Row icon={Phone}>
              <p className="text-[#FBF3E4] font-semibold">Phone</p>
              <a href={BUSINESS.tel} className="text-[#E4C45A] text-sm mt-0.5 hover:underline font-medium">
                {BUSINESS.phone}
              </a>
            </Row>
          </div>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={BUSINESS.tel}
              data-testid="visit-call-btn"
              className="flex items-center justify-center gap-2.5 bg-[#E8740C] hover:bg-[#C75A05] text-white px-7 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-xl"
            >
              <Phone size={19} /> Call to Order
            </a>
            <a
              href={BUSINESS.maps}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="visit-maps-btn"
              className="flex items-center justify-center gap-2.5 bg-[#FBF3E4]/10 hover:bg-[#FBF3E4]/20 border border-[#FBF3E4]/30 text-[#FBF3E4] px-7 py-4 rounded-full font-bold transition-all"
            >
              <Navigation size={19} /> Get Directions
            </a>
          </div>
        </div>

        <div ref={b.ref} className={`${b.className} rounded-3xl overflow-hidden shadow-2xl border-4 border-[#E4C45A]/30 h-[340px] sm:h-[440px]`}>
          <iframe
            title="Estaa Sweets HSR Layout location"
            data-testid="visit-map-embed"
            src="https://www.google.com/maps?q=12.909923,77.652084&z=16&output=embed"
            className="w-full h-full"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

const Row = ({ icon: Icon, children }) => (
  <div className="flex gap-4">
    <div className="w-11 h-11 rounded-xl bg-[#E8740C]/20 flex items-center justify-center shrink-0">
      <Icon size={20} className="text-[#E4C45A]" />
    </div>
    <div>{children}</div>
  </div>
);
