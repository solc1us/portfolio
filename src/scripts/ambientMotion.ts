type Playback = { pause(): void; resume(): void; revert(): void };
type Scene = { visible: boolean; build: () => Playback; playback?: Playback };

const scenes = new Map<Element, Scene>();
let observer: IntersectionObserver | undefined;
let preference: MediaQueryList | undefined;
let control: HTMLButtonElement | undefined;
let paused = false;
let initialized = false;
const pauseKey = "portfolio:ambient-paused";

function update() {
  const reduced = preference?.matches ?? true;
  let visible = false;
  for (const scene of scenes.values()) {
    visible ||= scene.visible;
    if (reduced) {
      scene.playback?.revert();
      scene.playback = undefined;
    } else if (scene.visible && !document.hidden && !paused) {
      (scene.playback ??= scene.build()).resume();
    } else {
      scene.playback?.pause();
    }
  }
  if (control) {
    control.hidden =
      (reduced || !visible) && document.activeElement !== control;
    control.setAttribute("aria-pressed", String(paused || reduced));
    control.setAttribute("aria-disabled", String(reduced));
  }
}

function init() {
  if (initialized) return;
  initialized = true;
  try {
    paused = sessionStorage.getItem(pauseKey) === "true";
  } catch {
    /* session storage is optional */
  }
  preference = matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pageshow", update);
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const scene = scenes.get(entry.target);
      if (scene) scene.visible = entry.isIntersecting;
    }
    update();
  });
}

function disconnectIfIdle() {
  if (scenes.size || control || !initialized) return;
  initialized = false;
  observer?.disconnect();
  observer = undefined;
  preference?.removeEventListener("change", update);
  preference = undefined;
  document.removeEventListener("visibilitychange", update);
  window.removeEventListener("pageshow", update);
}

export function observeAmbient(target: Element, build: Scene["build"]) {
  init();
  const scene: Scene = { visible: false, build };
  scenes.set(target, scene);
  observer?.observe(target);
  return () => {
    if (scenes.get(target) !== scene) return;
    scene.playback?.revert();
    observer?.unobserve(target);
    scenes.delete(target);
    update();
    disconnectIfIdle();
  };
}

export function bindAmbientControl(button: HTMLButtonElement) {
  init();
  control = button;
  const toggle = () => {
    if (preference?.matches) return;
    paused = !paused;
    try {
      sessionStorage.setItem(pauseKey, String(paused));
    } catch {
      /* retain in memory */
    }
    update();
  };
  const onBlur = () => queueMicrotask(update);
  button.addEventListener("click", toggle);
  button.addEventListener("blur", onBlur);
  update();
  return () => {
    button.removeEventListener("click", toggle);
    button.removeEventListener("blur", onBlur);
    button.hidden = true;
    control = undefined;
    for (const [element, scene] of scenes) {
      scene.playback?.revert();
      observer?.unobserve(element);
    }
    scenes.clear();
    disconnectIfIdle();
  };
}
