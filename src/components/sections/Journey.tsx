import { journey } from "@/data/site";
import { useCinematic } from "@/hooks/useCinematic";

export function Journey() {
  const scope = useCinematic(({ gsap, reduced, root }) => {
    const q = gsap.utils.selector(root);
    if (!reduced) {
      gsap.fromTo(
        q(".journey-rail"),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
        },
      );
    }
    q(".journey-item").forEach((el: Element) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: reduced ? 0 : 48 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.3 : 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        },
      );
    });
  });

  return (
    <section ref={scope as never} className="relative">
      <div className="mx-auto max-w-[1400px] px-6 py-[16vh] md:px-10">
        <p className="label-eyebrow">07 — Journey</p>
        <ol className="relative mt-16 pl-8 md:pl-16">
          <span
            aria-hidden="true"
            className="journey-rail absolute left-0 top-2 h-full w-px bg-ember/60 md:left-6"
          />
          {journey.map((j) => (
            <li key={j.title} className="journey-item relative pb-16 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-3 h-1.5 w-1.5 rounded-full bg-ember md:-left-10"
              />
              <p className="font-mono text-xs tracking-[0.3em] text-ember">{j.year}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground md:text-4xl">
                {j.title}
              </h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
                {j.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
