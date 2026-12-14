import { gsap } from "gsap";
import { observeAmbient } from "./ambientMotion";

const durations = {
  understand: 4.8,
  design: 5.8,
  engineer: 3.8,
  deliver: 5.85,
};
type Stage = keyof typeof durations;

function score(scene: Element, stage: Stage) {
  const cycle = gsap.timeline({
    id: `worker:${stage}`,
    paused: true,
    repeat: -1,
    defaults: { ease: "sine.inOut", force3D: false },
  });
  const part = (name: string, origin?: string) => {
    const target = scene.querySelector(`[data-part="${name}"]`);
    if (!target) throw new Error(`Missing ${stage} worker part: ${name}`);
    if (origin) gsap.set(target, { transformOrigin: origin });
    return target;
  };
  const rightShoulder = "10% 18%";
  const leftShoulder = "92% 18%";

  if (stage === "understand") {
    const reach = part("measure-arm", rightShoulder);
    const markers = part("markers", "0% 50%");
    const aim = part("survey-arm", leftShoulder);
    const head = part("survey-look", "50% 92%");
    const instrument = part("instrument", "42% 86%");
    cycle
      .to(reach, { scaleX: 1.22, rotation: 18, duration: 0.62 }, 0.18)
      .to(markers, { x: 4, y: -0.7, opacity: 0.76, duration: 0.42 }, 0.72)
      .to(aim, { rotation: 13, scaleX: 1.26, duration: 0.64 }, 1.22)
      .to(instrument, { rotation: 11, duration: 0.42 }, 1.66)
      .to(head, { rotation: -17, x: -2, y: 2, duration: 0.42 }, 2.12)
      .to(reach, { scaleX: 1, rotation: 0, duration: 0.75 }, 2.6)
      .to(markers, { x: 0, y: 0, opacity: 1, duration: 0.46 }, 2.88)
      .to(head, { rotation: 0, x: 0, y: 0, duration: 0.52 }, 3.28)
      .to(aim, { rotation: 0, scaleX: 1, duration: 0.62 }, 3.52)
      .to(instrument, { rotation: 0, duration: 0.55 }, 3.62);
  } else if (stage === "design") {
    const point = part("point-arm", rightShoulder);
    const hand = part("model-arm", leftShoulder);
    const model = part("model", "55% 80%");
    cycle
      .to(point, { rotation: 5, scaleX: 1.24, duration: 0.54 }, 0.25)
      .to(point, { rotation: -13, scaleX: 1.49, duration: 0.56 }, 1.17)
      .to(hand, { rotation: -18, scaleX: 1.19, duration: 0.62 }, 1.75)
      .to(model, { x: -6, y: -4, rotation: -10, duration: 0.58 }, 2.22)
      .to(model, { y: 1, duration: 0.35 }, 2.8)
      .to(hand, { rotation: -33, scaleX: 1.32, duration: 0.5 }, 2.22)
      .to(point, { rotation: 12, scaleX: 1.16, duration: 0.45 }, 3.17)
      .to(point, { rotation: 0, scaleX: 1, duration: 0.52 }, 3.92)
      .to(model, { x: 0, y: 0, rotation: 0, duration: 0.65 }, 4.28)
      .to(hand, { rotation: 0, scaleX: 1, duration: 0.75 }, 4.48);
  } else if (stage === "engineer") {
    const near = part("key-near", rightShoulder);
    const far = part("key-far", rightShoulder);
    const display = part("display-lines");
    const connector = part("connector");
    const reach = part("connect-arm", leftShoulder);
    for (const [index, start] of [
      0.12, 0.45, 0.78, 1.09, 2.06, 2.38, 2.73,
    ].entries()) {
      cycle.to(
        index % 2 ? far : near,
        {
          keyframes: [
            { rotation: 11, x: 2.2, duration: 0.13 },
            { rotation: 0, x: 0, duration: 0.16 },
          ],
        },
        start,
      );
    }
    cycle
      .to(display, { x: -1.7, y: 0.6, opacity: 0.55, duration: 0.19 }, 0.92)
      .to(display, { x: 0, y: 0, opacity: 1, duration: 0.22 }, 2.44)
      .to(reach, { rotation: -31, scaleX: 1.12, duration: 0.58 }, 0.65)
      .to(connector, { x: -4, y: -4, rotation: 5, duration: 0.42 }, 1.13)
      .to(reach, { rotation: -18, scaleX: 1.29, duration: 0.47 }, 1.31)
      .to(connector, { x: 0, y: 0, rotation: 0, duration: 0.36 }, 2.05)
      .to(reach, { rotation: 0, scaleX: 1, duration: 0.55 }, 2.46);
  } else {
    const align = part("assembly-arm", leftShoulder);
    const component = part("final-component", "73% 85%");
    const check = part("check-arm", rightShoulder);
    const checklist = part("checklist", "20% 90%");
    const head = part("check-look", "50% 95%");
    cycle
      .to(align, { rotation: -18, scaleX: 1.18, duration: 0.62 }, 0.28)
      .to(component, { x: 3, y: -5, rotation: -8, duration: 0.52 }, 0.78)
      .to(align, { rotation: 8, scaleX: 1.27, duration: 0.68 }, 1.34)
      .to(component, { x: -2, y: 0, rotation: 0, duration: 0.62 }, 1.49)
      .to(check, { rotation: -22, scaleX: 1.05, duration: 0.52 }, 2.18)
      .to(checklist, { x: -1, y: -5, rotation: -16, duration: 0.52 }, 2.18)
      .to(head, { rotation: 15, x: 2, y: 1, duration: 0.52 }, 2.63)
      .to(align, { rotation: 0, scaleX: 1, duration: 0.64 }, 3.1)
      .to(component, { x: 0, duration: 0.4 }, 3.17)
      .to(head, { rotation: 0, x: 0, y: 0, duration: 0.48 }, 3.98)
      .to(check, { rotation: 0, scaleX: 1, duration: 0.59 }, 4.35)
      .to(checklist, { x: 0, y: 0, rotation: 0, duration: 0.59 }, 4.35);
  }
  // Hold the neutral pose before the next take; each stage starts at a different phase.
  cycle.to({}, { duration: 0.01, inherit: false }, durations[stage] - 0.01);
  return cycle;
}

export function observeWorkers(section: HTMLElement, stack: HTMLElement) {
  const plates = Array.from(
    stack.querySelectorAll<HTMLElement>("[data-layer]"),
  );
  const timelines = new Map<HTMLElement, gsap.core.Timeline>();
  const focusScene = () => {
    for (const [plate, cycle] of timelines) {
      cycle.timeScale(plate.getAttribute("aria-pressed") === "true" ? 1.08 : 1);
    }
  };
  const unobserve = observeAmbient(section, () => {
    const context = gsap.context(() => {
      const phases = {
        understand: 0.08,
        design: 0.43,
        engineer: 0.24,
        deliver: 0.68,
      };
      for (const plate of plates) {
        const stage = plate.dataset.layer as Stage;
        timelines.set(plate, score(plate, stage).progress(phases[stage]));
      }
      focusScene();
    }, stack);
    return {
      pause: () => timelines.forEach((cycle) => cycle.pause()),
      resume: () => timelines.forEach((cycle) => cycle.resume()),
      revert() {
        context.revert();
        timelines.clear();
      },
    };
  });
  return { focusScene, stop: unobserve };
}
