import { useEffect } from "react";
import Lenis from "lenis";
import { initGsap, prefersReducedMotion, isCoarse } from "@/lib/motion";

/** Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger. */
export function useSmoothScroll() {
  useEffect(() => {
    const { ScrollTrigger } = initGsap();
    // Cheaper scroll bookkeeping: skip resize churn from mobile URL-bar movement.
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

    // Touch devices keep native scrolling — JS-driven smoothing is the main
    // source of jank there.
    if (prefersReducedMotion() || isCoarse()) return;
    const { gsap } = initGsap();

    const lenis = new Lenis({
      duration: 1,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
