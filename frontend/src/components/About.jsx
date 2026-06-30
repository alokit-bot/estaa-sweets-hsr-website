import { useReveal } from "../hooks/useReveal";

const ABOUT_IMG =
  "https://images.pexels.com/photos/5864767/pexels-photo-5864767.jpeg?auto=compress&cs=tinysrgb&w=1000";

export const About = () => {
  const a = useReveal();
  const b = useReveal();
  return (
    <section id="about" data-testid="about-section" className="bg-[#FBF3E4] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div ref={a.ref} className={`${a.className} img-zoom-wrap relative rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1`}>
          <img src={ABOUT_IMG} alt="Estaa Sweets display counter" className="img-zoom w-full h-[340px] sm:h-[480px] object-cover" />
          <div className="absolute -bottom-px inset-x-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-5 left-5 bg-[#5A1212]/90 backdrop-blur-sm rounded-2xl px-5 py-3">
            <p className="text-[#E4C45A] font-display text-2xl font-bold">Andhra-rooted</p>
            <p className="text-[#FBF3E4]/80 text-sm">Handcrafted since years</p>
          </div>
        </div>

        <div ref={b.ref} className={`${b.className} order-1 lg:order-2`}>
          <span className="text-[#E8740C] font-bold tracking-[0.2em] text-sm uppercase">Our Story</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#5A1212] mt-3 leading-tight">
            Tradition you can taste in every bite
          </h2>
          <div className="mt-6 space-y-4 text-[#2A1410]/80 text-base sm:text-lg leading-relaxed">
            <p>
              Estaa Sweets began with a simple belief — that the soul of a celebration lives
              in its sweets. Rooted deeply in Andhra and South Indian sweet-making tradition,
              we bring the artistry of authentic <strong>Pootharekulu</strong> and time-honoured
              mithai to Bengaluru's families.
            </p>
            <p>
              Everything is handcrafted in small batches, in <strong>pure ghee</strong>, with
              <strong> no artificial preservatives</strong>. From festival feasts to corporate
              gifting and everyday indulgence, Estaa has become a name Bengaluru trusts across
              five neighbourhoods.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Pure Ghee", "No Preservatives", "Andhra Heritage", "Made Fresh Daily"].map((t) => (
              <span key={t} className="bg-[#5A1212]/5 border border-[#5A1212]/15 text-[#5A1212] rounded-full px-4 py-2 text-sm font-semibold">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
