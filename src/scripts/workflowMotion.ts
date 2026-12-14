/** Add the same short construction to archive selections and static studies. */
export function drawWorkflow(
  timeline: gsap.core.Timeline,
  figure: Element,
  at = 0,
) {
  const pieces = Array.from(
    figure.querySelectorAll("[data-flow-node], [data-flow-wire]"),
  );
  const step = Math.min(0.055, 0.48 / Math.max(1, pieces.length - 1));
  pieces.forEach((piece, index) => {
    const time = at + index * step;
    if (piece.hasAttribute("data-flow-wire")) {
      timeline.from(
        piece,
        { opacity: 0.2, clipPath: "inset(0 90% 0 0)", duration: 0.27 },
        time,
      );
    } else {
      timeline.from(piece, { y: 6, opacity: 0.72, duration: 0.28 }, time);
    }
  });
}
