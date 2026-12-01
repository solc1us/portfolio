<script lang="ts">
  import { onMount, tick } from "svelte";
  import { gsap } from "gsap";
  import type { engineeringStages } from "../content/profile";

  let { stages }: { stages: typeof engineeringStages } = $props();
  let ready = $state(false);
  let active = $state(0);
  let detail = $state<HTMLElement>();
  let motion: gsap.core.Timeline | undefined;
  let preference: MediaQueryList;
  let revision = 0;

  function reset() {
    revision++;
    motion?.revert();
    motion = undefined;
  }

  onMount(() => {
    preference = matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", reset);
    ready = true;
    return () => {
      ready = false;
      reset();
      preference.removeEventListener("change", reset);
    };
  });

  async function select(index: number, event: MouseEvent) {
    if (index === active) return;
    const plane = (event.currentTarget as HTMLButtonElement).querySelector(
      ".plane",
    );
    reset();
    const change = revision;
    active = index;
    await tick();
    if (change !== revision || preference.matches || !plane || !detail) return;
    motion = gsap.timeline({ defaults: { ease: "power3.out" } });
    motion
      .from(plane, { x: -14, duration: 0.42 }, 0)
      .from(detail, { y: 7, opacity: 0.62, duration: 0.3 }, 0.04);
  }
</script>

{#snippet drawing(index: number)}
  <svg class="plane" viewBox="0 0 340 80" fill="none" aria-hidden="true">
    <path class="edge" d="M8 52 79 72 331 32v7L79 79 8 59Z" />
    <path class="top" d="M8 52 260 12 331 32 79 72Z" />
    {#if index === 0}
      <path
        class="seam"
        d="m43 52 222-35m-194 46 222-35m-174 31-54-16m116 6-54-16m115 6-54-16"
      />
    {:else if index === 1}
      <path
        class="seam"
        d="m45 52 62-10 35 10-62 10Zm83-14 76-12 35 10-76 12Zm90-15 43-7 42 12-43 7Z"
      />
    {:else if index === 2}
      <path
        class="seam"
        d="m54 51 71-11 32 9 100-16m-105 7 45-7 32 8 61-10M98 62l67-11"
      />
      <circle cx="54" cy="51" r="3" /><circle cx="257" cy="33" r="3" /><circle
        cx="290"
        cy="31"
        r="3"
      />
    {:else}
      <path class="seam" d="m44 52 217-34 41 12L85 64Zm192-25 13 4 22-8" />
    {/if}
  </svg>
{/snippet}

<div class="assembly" class:ready>
  <div
    class="stack"
    role={ready ? "group" : undefined}
    aria-label={ready ? "Work layers" : undefined}
  >
    {#each stages as stage, index (stage.id)}
      {#if ready}
        <button
          class="layer"
          type="button"
          aria-pressed={active === index}
          aria-controls="layer-detail"
          onclick={(event) => select(index, event)}
        >
          {@render drawing(index)}
          <span>{stage.title}</span>
        </button>
      {:else}
        <div class="layer static" aria-hidden="true">
          {@render drawing(index)}<span>{stage.title}</span>
        </div>
      {/if}
    {/each}
  </div>
  {#if ready}
    <div id="layer-detail" class="detail" aria-live="polite" aria-atomic="true">
      <div bind:this={detail}>
        <h4>{stages[active].title}</h4>
        <p>{stages[active].description}</p>
      </div>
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
    gap: 1.45rem 2rem;
    align-items: center;
    min-inline-size: 0;
  }
  .stack {
    position: relative;
    isolation: isolate;
    padding-block: 0.4rem;
  }
  .stack::before {
    content: "";
    position: absolute;
    inset: 8% 33% 8% 14%;
    border-inline: 1px dashed var(--color-architectural);
    z-index: -1;
  }
  .layer {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(6rem, 24%);
    align-items: center;
    gap: clamp(0.5rem, 2vw, 1.25rem);
    inline-size: 100%;
    min-block-size: 3rem;
    color: var(--color-muted);
    text-align: start;
    font: 550 clamp(0.94rem, 1.6vw, 1.2rem)/1.2 var(--font-display);
  }
  button.layer {
    cursor: pointer;
    touch-action: manipulation;
  }
  .layer span {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  .layer span::before {
    content: "";
    inline-size: 0.55em;
    border-block-start: 1px solid currentColor;
  }
  .layer:hover,
  .layer[aria-pressed="true"] {
    color: var(--color-ink);
  }
  .plane {
    display: block;
    width: 100%;
    overflow: visible;
  }
  .edge,
  .top {
    fill: var(--color-surface);
    stroke: var(--color-architectural);
  }
  .edge {
    fill: var(--color-canvas);
  }
  .seam {
    stroke: var(--color-accent-strong);
    opacity: 0.6;
  }
  circle {
    fill: var(--color-accent-strong);
  }
  .layer[aria-pressed="true"] .plane {
    translate: 0.4rem 0;
  }
  .layer[aria-pressed="true"] .top {
    fill: color-mix(
      in srgb,
      var(--color-accent-strong) 35%,
      var(--color-surface)
    );
    stroke: var(--color-accent);
  }
  .layer[aria-pressed="true"] .seam {
    stroke: var(--color-ink);
    opacity: 1;
  }
  .layer[aria-pressed="true"] span::before {
    border-block-start-width: 3px;
    color: var(--color-accent);
  }
  .detail {
    border-inline-start: 2px solid var(--color-accent);
    padding-inline-start: 1.1rem;
  }
  .ready .detail {
    min-block-size: 8.4rem;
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
  @media (min-width: 58rem) {
    .assembly {
      grid-template-columns: minmax(0, 2.2fr) minmax(12rem, 1fr);
    }
  }
</style>
