"use client";

import { useEffect } from "react";

// Makes things glide in as they scroll into view: section headings and every element marked data-reveal
// (the recipe cards). Only things that start below the screen are animated.
//
// It uses the browser's animation tool (element.animate) and never writes attributes or styles onto the
// elements: React may still be taking over the page, and changed attributes would make it report an error.
const SELECTOR = "[data-reveal], .section-head";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    const waiting = new Map<Element, Animation>();
    let batch = 0;
    let batchTimer: ReturnType<typeof setTimeout> | undefined;

    const show = (el: Element, delay: number) => {
      const animation = waiting.get(el);
      if (!animation) return;
      waiting.delete(el);
      animation.effect?.updateTiming({ delay });
      animation.play();
      // afterwards the element is left exactly as the stylesheet draws it
      animation.finished.then(() => animation.cancel()).catch(() => {});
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
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        const animation = el.animate(
          [
            { opacity: 0, translate: "0 30px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 750, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "both" },
        );
        animation.pause();
        waiting.set(el, animation);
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
      waiting.forEach((animation) => animation.cancel());
      waiting.clear();
    };
  }, []);

  return null;
}
