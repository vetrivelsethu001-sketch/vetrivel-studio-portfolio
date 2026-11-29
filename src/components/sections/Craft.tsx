import { craft } from "@/data/site";
import { useCinematic } from "@/hooks/useCinematic";

export function Craft() {
  const scope = useCinematic(({ gsap, reduced }) => {
    const q = gsap.utils.selector(scope.current as unknown as Element);
    q(".craft-row").forEach((row: Element) => {
      gsap.fromTo(
        row,
        { yPercent: reduced ? 0 : 18, opacity: 0, clipPath: "inset(0 0 100% 0)" },
        {
          yPercent: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: reduced ? 0.4 : 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 84%" },
        },
      );
    });
  });

  return (
    <section
      ref={scope as never}
      className="relative border-y border-border bg-[linear-gradient(180deg,transparent,oklch(0.18_0.02_50/0.5),transparent)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-[16vh] md:px-10">
        <p className="label-eyebrow">03 — What I build</p>
        <div className="mt-16">
          {craft.map((c) => (
            <article
              key={c.n}
              className="craft-row grid gap-6 border-t border-border py-12 md:grid-cols-[6rem_1fr_1fr] md:gap-12"
            >
              <span className="label-eyebrow pt-2">{c.n}</span>
              <h3 className="font-display text-3xl leading-tight font-semibold tracking-tight text-foreground md:text-5xl">
                {c.title}
              </h3>
              <p className="max-w-md self-end text-base leading-relaxed text-muted-foreground">
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
