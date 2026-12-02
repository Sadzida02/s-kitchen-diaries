"use client";

import { useEffect } from "react";

// Makes things glide in as they scroll into view: section headings and every element marked data-reveal
// (the recipe cards). Elements that are already on screen, or above it, just appear. Nothing is hidden for
// people who asked for less motion, or when this script cannot run.
const SELECTOR = "[data-reveal], .section-head";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.setAttribute("data-motion", "");

    const seen = new WeakSet<Element>();
    let batch = 0;
    let batchTimer: ReturnType<typeof setTimeout> | undefined;

    const show = (el: Element, delay: number) => {
      (el as HTMLElement).style.setProperty("--reveal-delay", `${delay}ms`);
      el.setAttribute("data-revealed", "");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // things that arrive together come in one after another
            show(entry.target, Math.min(batch++, 6) * 80);
            clearTimeout(batchTimer);
            batchTimer = setTimeout(() => (batch = 0), 200);
            observer.unobserve(entry.target);
          } else if (entry.boundingClientRect.bottom < 0) {
            // already scrolled past (for example after jumping to an anchor)
            show(entry.target, 0);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        observer.observe(el);
      });
    };
    scan();

    // pages that load more content later (filters, streamed parts) get scanned again
    let scanTimer: ReturnType<typeof setTimeout> | undefined;
    const mutations = new MutationObserver(() => {
      clearTimeout(scanTimer);
      scanTimer = setTimeout(scan, 120);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      clearTimeout(batchTimer);
      clearTimeout(scanTimer);
      root.removeAttribute("data-motion");
    };
  }, []);

  return null;
}
