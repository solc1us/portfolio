<script lang="ts">
  import { onMount, tick } from "svelte";
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import LayerDrawing from "../components/LayerDrawing.svelte";
  import { observeWorkers } from "../scripts/workerMotion";
  import type { engineeringStages } from "../content/profile";

  let { stages }: { stages: typeof engineeringStages } = $props();
  let ready = $state(false);
  let active = $state(0);
  let stack = $state<HTMLElement>();
  let workers: ReturnType<typeof observeWorkers> | undefined;
  let visualOrder = $derived(
    stages.map((stage, index) => ({ stage, index })).reverse(),
  );

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    let mounted = true;
    let assembled = false;
    ready = true;
    void tick().then(() => {
      if (!mounted || !stack) return;
      const drawing = stack;
      workers = observeWorkers(
        drawing.closest<HTMLElement>("#practice") ?? drawing,
        drawing,
      );
      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (assembled) return;
        let construction: gsap.core.Timeline | undefined;
        const trigger = ScrollTrigger.create({
          trigger: drawing,
          start: "top 82%",
          once: true,
          onEnter() {
            assembled = true;
            const plates = Array.from(
              drawing.querySelectorAll("[data-layer-build]"),
            ).reverse();
            const scenes = Array.from(
              drawing.querySelectorAll("[data-layer-scene]"),
            ).reverse();
            construction = gsap.timeline({ defaults: { ease: "power3.out" } });
            construction.from(
              plates,
              { y: 18, opacity: 0.48, duration: 0.43, stagger: 0.085 },
              0,
            );
            construction.from(
              scenes,
              { opacity: 0.24, duration: 0.34, stagger: 0.07 },
              0.22,
            );
          },
        });
        return () => {
          trigger.kill();
          construction?.revert();
        };
      });
    });
    function stop() {
      mounted = false;
      media.revert();
      workers?.stop();
      workers = undefined;
    }
    function onPageHide(event: PageTransitionEvent) {
      if (!event.persisted) stop();
    }
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      stop();
    };
  });

  async function select(index: number) {
    if (index === active) return;
    active = index;
    await tick();
    workers?.focusScene();
  }
</script>

{#snippet plate(index: number)}
  <span class="plate">
    <span data-layer-build><LayerDrawing {index} /></span>
  </span>
{/snippet}

<div class="assembly" class:ready>
  <div
    class="stack"
    bind:this={stack}
    role={ready ? "group" : undefined}
    aria-label={ready ? "Work layers" : undefined}
  >
    {#each visualOrder as { stage, index } (stage.id)}
      {#if ready}
        <button
          class="layer"
          type="button"
          data-layer={stage.id}
          aria-pressed={active === index}
          aria-controls="layer-detail"
          onclick={() => select(index)}
        >
          {@render plate(index)}<span class="label">{stage.title}</span>
        </button>
      {:else}
        <div
          class="layer static"
          aria-hidden="true"
          class:foundation={index === 0}
        >
          {@render plate(index)}<span class="label">{stage.title}</span>
        </div>
      {/if}
    {/each}
  </div>
  {#if ready}
    <div id="layer-detail" class="detail" aria-live="polite" aria-atomic="true">
      <h4>{stages[active].title}</h4>
      <p>{stages[active].description}</p>
    </div>
  {:else}
    <dl class="detail">
      {#each stages as stage (stage.id)}
        <div>
          <dt>{stage.title}</dt>
          <dd>{stage.description}</dd>
        </div>
      {/each}
    </dl>
  {/if}
</div>

<style>
  .assembly {
    display: grid;
    gap: 1.3rem clamp(1.3rem, 3vw, 2.25rem);
    align-items: center;
    min-inline-size: 0;
  }
  .stack {
    --extension: clamp(0.9rem, 2.4vw, 2.1rem);
    position: relative;
    isolation: isolate;
    padding-inline-start: var(--extension);
  }
  .stack::before {
    content: "";
    position: absolute;
    inset: 12% 31% 8% 22%;
    border-inline: 1px dashed var(--color-architectural);
    z-index: -1;
  }
  .layer {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(5.75rem, 21%);
    align-items: center;
    gap: clamp(0.15rem, 1.5vw, 0.85rem);
    inline-size: 100%;
    min-block-size: 3rem;
    color: var(--color-muted);
    text-align: start;
    font: 550 clamp(0.87rem, 1.4vw, 1.13rem)/1.2 var(--font-display);
  }
  button.layer {
    cursor: pointer;
    touch-action: manipulation;
  }
  .label {
    display: flex;
    align-items: center;
    gap: 0.38rem;
  }
  .label::before {
    content: "";
    inline-size: 0.45em;
    flex: none;
    border-block-start: 1px solid currentColor;
  }
  .plate,
  .plate > span {
    display: block;
    min-inline-size: 0;
  }
  .plate {
    transition: translate var(--motion-standard) var(--motion-ease);
  }
  .layer:hover,
  .layer[aria-pressed="true"],
  .foundation {
    color: var(--color-ink);
  }
  .layer[aria-pressed="true"],
  .foundation {
    --layer-top: color-mix(
      in srgb,
      var(--color-accent-strong) 38%,
      var(--color-surface)
    );
    --layer-line: var(--color-accent);
    --layer-seam: var(--color-ink);
  }
  .layer[aria-pressed="true"] .plate,
  .foundation .plate {
    translate: calc(-1 * var(--extension)) 0;
  }
  .layer[aria-pressed="true"] .label::before,
  .foundation .label::before {
    border-block-start-width: 3px;
    color: var(--color-accent);
  }
  .detail {
    border-inline-start: 2px solid var(--color-accent);
    padding-inline-start: 1.1rem;
  }
  .ready .detail {
    min-block-size: 7rem;
  }
  h4,
  dt {
    font: 550 clamp(1.45rem, 2.7vw, 2.15rem)/1.1 var(--font-display);
    letter-spacing: -0.045em;
  }
  p,
  dd {
    color: var(--color-muted);
    max-inline-size: 32ch;
    margin-block-start: 0.55rem;
  }
  dl > div + div {
    margin-block-start: 1rem;
  }
  @media (min-width: 61rem) {
    .assembly {
      grid-template-columns: minmax(0, 2.5fr) minmax(10rem, 1fr);
    }
  }
</style>
