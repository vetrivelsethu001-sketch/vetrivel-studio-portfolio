import { StarField } from "@/components/StarField";
import { useCinematic } from "@/hooks/useCinematic";

export function Contact() {
  const scope = useCinematic(({ gsap, reduced, root }) => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".cta-line"),
      { yPercent: reduced ? 0 : 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: reduced ? 0.3 : 1.5,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 65%" },
      },
    );
    if (!reduced) {
      gsap.fromTo(
        q(".cta-glow"),
        { scale: 0.6, opacity: 0.25 },
        {
          scale: 1.1,
          opacity: 0.8,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: 1 },
        },
      );
    }
  });

  return (
    <section
      id="contact"
      ref={scope as never}
      className="grain relative flex min-h-dvh flex-col justify-between overflow-hidden"
    >
      <div className="absolute inset-0 opacity-70">
        <StarField />
      </div>
      <div
        className="cta-glow pointer-events-none absolute left-1/2 top-full h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, oklch(0.66 0.17 45 / 0.35) 0%, transparent 62%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 py-[18vh] md:px-10">
        <p className="label-eyebrow">08 — Next</p>
        <h2 className="display-xl mt-8 text-foreground">
          <span className="block overflow-hidden">
            <span className="cta-line block">LET'S</span>
          </span>
          <span className="block overflow-hidden">
            <span className="cta-line block text-ember">BUILD</span>
          </span>
        </h2>
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Open to product engineering work, creative development and long-term collaborations.
          </p>
          <a
            href="mailto:vetrivelsethu001@gmail.com"
            className="group inline-flex w-fit min-w-0 max-w-full items-center gap-4 break-all border-b border-border pb-2 font-display text-2xl tracking-tight text-foreground transition-colors duration-500 hover:border-ember md:text-3xl focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
          >
            vetrivelsethu001@gmail.com
            <span className="h-px w-10 bg-ember transition-all duration-500 group-hover:w-16" />
          </a>
        </div>
      </div>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-8 md:px-10">
        <p className="label-eyebrow">© 2026 Vetrivel</p>
        <ul className="flex gap-8">
          {[
            ["GitHub", "https://github.com/vetrivelsethu001-sketch"],
            ["LinkedIn", "https://www.linkedin.com/in/vetrivel-sethu"],
            ["X", "https://x.com/_itzx_vetri__"],
          ].map(([l, h]) => (
            <li key={l}>
              <a
                href={h}
                target="_blank"
                rel="noreferrer noopener"
                className="label-eyebrow transition-colors duration-300 hover:text-foreground"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
