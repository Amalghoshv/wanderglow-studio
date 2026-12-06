import { useEffect } from "react";

const REVEAL_SELECTOR = ".reveal, .reveal-item, .reveal-left, .reveal-right, .reveal-scale";

export function useScrollReveal(key?: string) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (elements.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Reveal immediately if already inside or above the initial viewport
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("revealed");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [key]);
}
