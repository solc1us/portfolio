import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function smoothWheel() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add(
    "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    () => {
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true,
        anchors: false,
        virtualScroll: ({ event }) => !event.shiftKey,
      });
      const off = lenis.on("scroll", ScrollTrigger.update);
      const drive = (seconds: number) => lenis.raf(seconds * 1000);
      const stopInertia = () => {
        if (lenis.isScrolling !== "smooth") return;
        lenis.stop();
        lenis.start();
      };
      const visibility = () => {
        if (document.hidden) {
          stopInertia();
          gsap.ticker.remove(drive);
        } else gsap.ticker.add(drive);
      };
      const keys = new Set([
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
        "Tab",
      ]);
      const onKey = (event: KeyboardEvent) => {
        if (keys.has(event.key)) stopInertia();
      };
      const onLink = (event: MouseEvent) => {
        if (event.target instanceof Element && event.target.closest("a[href]"))
          stopInertia();
      };
      // Do not replace native clicks, focus, scrolling keys, or scroll restoration.
      const listeners = new AbortController();
      const options = { capture: true, signal: listeners.signal };
      document.addEventListener("keydown", onKey, options);
      document.addEventListener("click", onLink, options);
      document.addEventListener("visibilitychange", visibility, options);
      window.addEventListener("popstate", stopInertia, options);
      window.addEventListener("pagehide", stopInertia, options);
      visibility();
      return () => {
        listeners.abort();
        gsap.ticker.remove(drive);
        off();
        lenis.destroy();
      };
    },
  );
  return () => media.revert();
}
