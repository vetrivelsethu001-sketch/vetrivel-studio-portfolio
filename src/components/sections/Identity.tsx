import { useCinematic } from "@/hooks/useCinematic";

const line =
  "I build software where the interface is part of the argument — fast, considered, and quietly cinematic.";

export function Identity() {
  const scope = useCinematic(({ gsap, reduced }) => {
    const q = gsap.utils.selector(scope.current as unknown as Element);
    if (reduced) {
      gsap.set(q(".id-word"), { opacity: 1, filter: "blur(0px)" });
      return;
    }
    gsap.fromTo(
      q(".id-word"),
      { opacity: 0.08, filter: "blur(6px)", y: 14 },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top 72%",
          end: "bottom 62%",
          scrub: 0.8,
        },
      },
    );
    gsap.fromTo(
      q(".id-meta"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".id-meta", start: "top 88%" },
      },
    );
  });

  return (
    <section
      id="identity"
      ref={scope as never}
      className="relative mx-auto max-w-[1400px] px-6 py-[22vh] md:px-10"
    >
      <p className="label-eyebrow">02 — Identity</p>
      <p className="display-lg mt-10 max-w-5xl text-foreground">
        {line.split(" ").map((w, i) => (
          <span key={i} className="id-word mr-[0.28em] inline-block">
            {w}
          </span>
        ))}
      </p>
      <dl className="mt-24 grid gap-12 border-t border-border pt-12 md:grid-cols-3">
        {[
          ["Based", "Tamil Nadu, India — working remotely"],
          ["Focus", "AI-powered products, realtime systems, modern web"],
          ["Enjoys", "Ambiguous problems with a hard performance budget"],
        ].map(([k, v]) => (
          <div key={k} className="id-meta">
            <dt className="label-eyebrow">{k}</dt>
            <dd className="mt-3 text-base leading-relaxed text-foreground/80">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
