import { useRef } from "react";
import { projects } from "@/data/projects";
import { useCinematic } from "@/hooks/useCinematic";
import cipherly from "@art/project-cipherly.webp";
import oppgenie from "@art/project-oppgenie.webp";
import clientflow from "@art/project-clientflow.webp";

const visuals: Record<string, string> = { "01": cipherly, "02": oppgenie, "03": clientflow };

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scope = useCinematic(({ gsap, reduced, root }) => {
    const q = gsap.utils.selector(root);
    const track = trackRef.current;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;

    if (!reduced && desktop && track) {
      // Horizontal camera pan: the viewer travels sideways through the work.
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      q(".proj-visual").forEach((el: Element) => {
        gsap.fromTo(
          el,
          { scale: 1.22 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => "+=" + distance(),
              scrub: 1,
            },
          },
        );
      });
      return;
    }

    // Mobile / reduced: clip-path reveals in place, no pinning.
    q(".proj-panel").forEach((panel: Element) => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: reduced ? 0 : 40, clipPath: "inset(12% 0 12% 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0% 0)",
          duration: reduced ? 0.4 : 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: panel, start: "top 82%" },
        },
      );
    });
  });

  return (
    <section id="work" ref={scope as never} className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-6 top-10 z-20 md:left-10">
        <p className="label-eyebrow">04 — Selected work</p>
      </div>

      <div
        ref={trackRef}
        className="project-track flex flex-col gap-24 px-6 py-[16vh] md:px-10 lg:h-dvh lg:flex-row lg:items-center lg:gap-0 lg:py-0 lg:pl-[12vw] lg:pr-[20vw] lg:will-change-transform"
      >
        {projects.map((p) => (
          <article
            key={p.index}
            className="proj-panel relative flex shrink-0 flex-col gap-8 lg:mr-[8vw] lg:w-[68vw] lg:flex-row lg:items-end lg:gap-14"
          >
            <div className="group/visual relative aspect-[16/10] w-full overflow-hidden lg:w-[62%]">
              <img
                src={visuals[p.index]}
                alt={p.imageAlt}
                width={1600}
                height={1008}
                loading="lazy"
                decoding="async"
                className="proj-visual h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover/visual:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.13 0.008 60 / 0.85), transparent 55%)",
                }}
              />
              <span className="absolute left-5 top-5 font-mono text-xs tracking-[0.3em] text-ember">
                {p.index}
              </span>
            </div>

            <div className="lg:w-[38%] lg:pb-6">
              <h3 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                {p.name}
              </h3>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
                {p.summary}
              </p>
              <dl className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
                <div className="flex gap-6">
                  <dt className="label-eyebrow w-20">Role</dt>
                  <dd className="text-foreground/80">{p.role}</dd>
                </div>
                <div className="flex gap-6">
                  <dt className="label-eyebrow w-20">Stack</dt>
                  <dd className="text-foreground/80">{p.tech.join(" · ")}</dd>
                </div>
                <div className="flex gap-6">
                  <dt className="label-eyebrow w-20">Year</dt>
                  <dd className="text-foreground/80">{p.year}</dd>
                </div>
              </dl>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group mt-8 inline-flex items-center gap-3 text-sm tracking-[0.2em] text-foreground uppercase focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
              >
                {p.cta}
                <span className="h-px w-8 bg-ember transition-all duration-500 group-hover:w-14" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
