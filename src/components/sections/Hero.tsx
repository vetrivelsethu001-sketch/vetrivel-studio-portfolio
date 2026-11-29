import portrait from "@art/portrait-cut.webp";
import { isCoarse } from "@/lib/motion";
import { StarField } from "@/components/StarField";
import { useCinematic } from "@/hooks/useCinematic";
import { useMagnetic } from "@/hooks/useMagnetic";

export function Hero() {
  const cta = useMagnetic<HTMLAnchorElement>(0.3);
  const scope = useCinematic(({ gsap, reduced }) => {
    const q = gsap.utils.selector(scope.current as unknown as Element);
    const mobile = isCoarse();

    // Entry: light arrives before the subject does.
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(q(".hero-glow"), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 2.2 })
      .fromTo(
        q(".hero-figure"),
        mobile
          ? { opacity: 0, scale: 1.12 }
          : { opacity: 0, scale: 1.18, filter: "blur(22px)" },
        mobile
          ? { opacity: 1, scale: 1, duration: 2 }
          : { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.4 },
        0.15,
      )
      .fromTo(
        q(".hero-word"),
        { yPercent: 118, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.09 },
        0.5,
      )
      .fromTo(
        q(".hero-fade"),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, stagger: 0.12 },
        1.0,
      );

    if (reduced) {
      tl.progress(1);
      return;
    }

    // Ambient life: slow breathing glow + a barely-there float on the subject.
    gsap.to(q(".hero-glow"), {
      scale: 1.08,
      opacity: 0.82,
      duration: 7,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 2.2,
    });
    gsap.to(q(".hero-figure"), {
      y: mobile ? 6 : 12,
      duration: 6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 2.4,
    });

    // Camera: the whole frame pushes past the viewer on scroll.
    // No animated blur here — filter animation on a full-screen layer is the
    // single most expensive thing a scrub can do.
    gsap.to(q(".hero-stage"), {
      scale: 1.24,
      yPercent: -6,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: 0.6 },
    });
    gsap.to(q(".hero-figure"), {
      yPercent: 14,
      ease: "none",
      scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: 1 },
    });
    gsap.to(q(".hero-type"), {
      yPercent: -18,
      opacity: 0.2,
      ease: "none",
      scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: 0.8 },
    });

    // Scroll cue breathing at the base of the frame.
    gsap.to(q(".hero-cue"), {
      yPercent: 60,
      opacity: 0.25,
      duration: 1.8,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <section
      id="top"
      ref={scope as never}
      className="grain relative h-dvh min-h-[640px] w-full overflow-hidden"
    >
      <div className="hero-stage absolute inset-0 will-change-transform">
        <div
          className="hero-glow absolute left-1/2 top-[58%] h-[110vmax] w-[110vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.17 45 / 0.34) 0%, oklch(0.4 0.12 40 / 0.14) 34%, transparent 66%)",
          }}
        />
        <div className="absolute inset-0">
          <StarField />
        </div>

        <div className="hero-figure absolute bottom-0 right-[-16%] w-[84%] max-w-none opacity-0 sm:right-[-6%] sm:w-[70%] md:right-[-2%] md:w-[56%] lg:w-[50%]">
          <img
            src={portrait}
            alt="Vetrivel, Lead Software Engineer, portrait"
            width={1024}
            height={775}
            fetchPriority="high"
            className="h-auto w-full"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 46%, oklch(0 0 0 / 0.35) 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 46%, oklch(0 0 0 / 0.35) 82%, transparent 100%)",
              filter: "grayscale(1) contrast(1.18) brightness(0.94)",
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to right, var(--background) 8%, oklch(0.13 0.008 60 / 0.72) 48%, transparent 92%)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[38vh]"
          style={{ background: "linear-gradient(to top, var(--background), transparent)" }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden h-10 w-px -translate-x-1/2 overflow-hidden md:block"
      >
        <span className="hero-cue block h-6 w-px bg-ember/70" />
      </div>

      <div className="hero-type relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-20">
        <p className="hero-fade label-eyebrow opacity-0">Lead Software Engineer — NestCode Labs</p>
        <h1 className="display-xl mt-5 text-foreground">
          <span className="block overflow-hidden">
            <span className="hero-word block">VETRIVEL</span>
          </span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade text-edge max-w-md text-lg leading-relaxed text-muted-foreground opacity-0 md:text-xl">
            Building AI-powered products, real-time applications, and modern web experiences.
          </p>
          <a
            href="#work"
            ref={cta}
            className="hero-fade group inline-flex w-fit items-center gap-4 border-b border-border pb-2 text-sm tracking-[0.22em] text-foreground uppercase opacity-0 transition-colors duration-500 hover:border-ember focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
          >
            Explore my work
            <span className="inline-block h-px w-10 bg-ember transition-all duration-500 group-hover:w-16" />
          </a>
        </div>
      </div>
    </section>
  );
}
