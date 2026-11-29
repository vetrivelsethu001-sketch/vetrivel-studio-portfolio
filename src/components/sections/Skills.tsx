import { skills } from "@/data/site";
import { useCinematic } from "@/hooks/useCinematic";

export function Skills() {
  const scope = useCinematic(({ gsap, reduced, root }) => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".skill-line"),
      { opacity: 0, x: reduced ? 0 : -40, filter: "blur(8px)" },
      {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: reduced ? 0.3 : 1.1,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: root, start: "top 70%" },
      },
    );
    if (!reduced) {
      gsap.to(q(".skill-sheen"), {
        yPercent: 120,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }
  });

  return (
    <section ref={scope as never} className="relative overflow-hidden border-t border-border">
      <div
        className="skill-sheen pointer-events-none absolute inset-x-0 -top-1/2 h-1/2"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.76 0.16 58 / 0.1), transparent)",
        }}
      />
      <div className="mx-auto max-w-[1400px] px-6 py-[18vh] md:px-10">
        <p className="label-eyebrow">06 — Technology</p>
        <ul className="mt-14">
          {skills.map((s, i) => (
            <li
              key={s}
              className="skill-line group flex items-baseline justify-between gap-6 border-b border-border py-5 transition-colors duration-500 hover:border-ember"
            >
              <span className="font-display text-2xl font-medium tracking-tight text-foreground/70 transition-colors duration-500 group-hover:text-foreground md:text-4xl">
                {s}
              </span>
              <span className="font-mono text-[0.65rem] tracking-[0.3em] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
