import { useLayoutEffect, useRef, type RefObject } from "react";
import { initGsap, prefersReducedMotion } from "@/lib/motion";
import type { gsap as gsapType } from "gsap";

type Ctx = { gsap: typeof gsapType; reduced: boolean; root: HTMLElement };

/**
 * Scoped GSAP context helper: all tweens created inside are reverted on unmount.
 * When reduced motion is on, `reduced` is true so callers can register a
 * restrained alternative instead of cinematic camera motion.
 */
export function useCinematic(build: (ctx: Ctx) => void, deps: unknown[] = []) {
  const scope = useRef<HTMLElement | null>(null);
  const buildRef = useRef(build);
  buildRef.current = build;

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const { gsap } = initGsap();
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => buildRef.current({ gsap, reduced, root }), root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope as RefObject<never>;
}
