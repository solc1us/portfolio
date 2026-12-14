import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function choreographHome(root: HTMLElement) {
  const media = gsap.matchMedia();
  const completed = new Set<string>();
  media.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 48rem)",
    },
    (context) => {
      if (!context.conditions?.motion) return;
      const q = (selector: string) => root.querySelector<HTMLElement>(selector);
      const runs: gsap.core.Animation[] = [];
      const triggers: ScrollTrigger[] = [];
      const once = (
        key: string,
        element: Element,
        start: string,
        play: () => gsap.core.Animation,
      ) => {
        if (completed.has(key)) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: element,
            start,
            once: true,
            onEnter() {
              completed.add(key);
              runs.push(play());
            },
          }),
        );
      };
      const hero = q(".entrance");
      const drawing = hero?.querySelector("studio-section > svg");
      const wide = context.conditions.wide;
      if (hero && drawing) {
        // Inner SVG groups retain the hero's existing formation and pointer transforms.
        gsap.to(drawing, {
          y: wide ? -28 : -12,
          scale: 0.98,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "clamp(top top)",
            end: "bottom top",
            scrub: 0.35,
          },
        });
      }
      const portrait = q("[data-portrait-reveal]");
      if (portrait)
        once("portrait", portrait, "top 87%", () =>
          gsap.from(portrait, {
            clipPath: "inset(0% 19% 13% 19%)",
            y: wide ? 14 : 7,
            ease: "power3.out",
            duration: 0.64,
          }),
        );

      const track = q("#experience .timeline");
      if (track && !completed.has("track")) {
        gsap.from(track.querySelectorAll("[data-track-stroke]"), {
          scaleX: 0.18,
          transformOrigin: "left center",
          ease: "none",
          stagger: 0.065,
          scrollTrigger: {
            trigger: track,
            start: "top 90%",
            end: "clamp(bottom 57%)",
            scrub: true,
            once: true,
            onLeave: () => completed.add("track"),
          },
        });
      }
      const closing = q("#contact");
      const rule = q("[data-contact-rule]");
      const channels = q("[data-contact-channels]");
      if (closing && rule && channels)
        once("closing", closing, "top 84%", () =>
          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .from(
              rule,
              { scaleX: 0.1, transformOrigin: "left", duration: 0.51 },
              0,
            )
            .from(
              channels,
              { x: wide ? 14 : 5, opacity: 0.75, duration: 0.38 },
              0.12,
            ),
        );

      // Hydration, project switching, fonts, and approved imagery can change section heights.
      // Coalesce those updates, without binding any animation to selection state.
      let frame = 0;
      const resize = new ResizeObserver(() => {
        if (!frame)
          frame = requestAnimationFrame(() => {
            frame = 0;
            ScrollTrigger.refresh();
          });
      });
      resize.observe(root);
      return () => {
        resize.disconnect();
        cancelAnimationFrame(frame);
        triggers.forEach((trigger) => trigger.kill());
        runs.forEach((run) => run.revert());
      };
    },
    root,
  );
  return () => media.revert();
}
