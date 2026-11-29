import { useCinematic } from "@/hooks/useCinematic";

const capabilities = [
  "Product engineering",
  "Full-stack web development",
  "Frontend architecture",
  "AI-powered applications",
  "Real-time applications",
  "Authentication & backend integration",
  "Database & API architecture",
  "UI/UX implementation",
  "Technical problem solving",
];

export function Experience() {
  const scope = useCinematic(({ gsap, reduced, root }) => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".exp-fade"),
      { opacity: 0, y: reduced ? 0 : 40 },
      {
        opacity: 1,
        y: 0,
        duration: reduced ? 0.4 : 1.2,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root, start: "top 72%" },
      },
    );
    gsap.fromTo(
      q(".exp-cap"),
      { opacity: 0, x: reduced ? 0 : -24 },
      {
        opacity: 1,
        x: 0,
        duration: reduced ? 0.3 : 0.9,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: root, start: "top 60%" },
      },
    );
  });

  return (
    <section
      id="experience"
      ref={scope as never}
      className="relative border-y border-border bg-[linear-gradient(180deg,transparent,oklch(0.18_0.02_50/0.5),transparent)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-[16vh] md:px-10">
        <p className="label-eyebrow">05 — Experience</p>

        <div className="exp-fade mt-16 grid gap-12 md:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              NestCode Labs
            </h2>
            <p className="mt-4 font-mono text-sm tracking-[0.2em] text-ember">
              Lead Software Engineer
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Present</p>
          </div>

          <div>
            <p className="text-lg leading-relaxed text-foreground/80">
              Currently leading product engineering at NestCode Labs, building real-world software
              across AI-powered products, real-time applications, and modern web experiences.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The role covers full-stack development, frontend architecture, database design, API
              integration, authentication, and UI/UX implementation — with a focus on shipping
              products that are technically sound and thoughtfully designed.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <li
              key={cap}
              className="exp-cap flex items-center gap-3 border-b border-border pb-3 text-sm text-foreground/70"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
              {cap}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
