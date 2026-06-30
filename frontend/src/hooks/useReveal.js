import { useEffect, useRef, useState } from "react";

// Adds `in-view` class when element scrolls into viewport (one-shot)
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shown, options]);

  return { ref, className: `reveal${shown ? " in-view" : ""}` };
}
