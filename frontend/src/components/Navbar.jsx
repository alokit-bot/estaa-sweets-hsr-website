import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { BUSINESS } from "../data";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Specialties", href: "#specialties" },
  { label: "Why Estaa", href: "#why" },
  { label: "Outlets", href: "#outlets" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#5A1212]/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#top" data-testid="nav-logo" className="flex items-center gap-2 group">
          <span className="text-2xl sm:text-3xl font-display font-black tracking-tight text-[#FBF3E4]">
            Estaa
          </span>
          <span className="text-2xl sm:text-3xl font-display font-light text-[#E4C45A]">
            Sweets
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className="text-[#FBF3E4]/90 hover:text-[#E4C45A] text-sm font-semibold tracking-wide transition-colors relative after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-[#E4C45A] hover:after:w-full after:transition-all"
            >
              {l.label}
            </a>
          ))}
          <a
            href={BUSINESS.tel}
            data-testid="nav-order-btn"
            className="flex items-center gap-2 bg-[#E8740C] hover:bg-[#C75A05] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 shadow-md"
          >
            <Phone size={16} /> Order Now
          </a>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          className="lg:hidden text-[#FBF3E4]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div data-testid="nav-mobile-menu" className="lg:hidden bg-[#5A1212] border-t border-[#E4C45A]/20 mt-3 px-5 py-4 flex flex-col gap-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[#FBF3E4]/90 hover:text-[#E4C45A] py-2 font-semibold border-b border-white/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href={BUSINESS.tel}
            className="flex items-center justify-center gap-2 bg-[#E8740C] text-white px-5 py-3 rounded-full font-bold mt-2"
          >
            <Phone size={18} /> Order Now
          </a>
        </div>
      )}
    </nav>
  );
};
