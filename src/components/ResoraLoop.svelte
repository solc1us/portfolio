<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { gsap } from "gsap";
  import { observeAmbient } from "../scripts/ambientMotion";
  import type { WorkflowNode } from "../content/workflows";

  let {
    nodes,
    feedback,
    block,
  }: {
    nodes: readonly WorkflowNode[];
    feedback?: string;
    block: Snippet<[WorkflowNode, number, boolean]>;
  } = $props();
  let diagram: SVGSVGElement;

  const rx = 231;
  const ry = 137;
  const centerX = 300;
  const centerY = 185;
  const point = (index: number) => {
    const angle = ((index * 60 - 90) * Math.PI) / 180;
    return {
      x: centerX + rx * Math.cos(angle),
      y: centerY + ry * Math.sin(angle),
    };
  };
  const segments = Array.from({ length: 6 }, (_, index) => {
    const start = point(index);
    const end = point(index + 1);
    const tip = point(index + 0.5);
    const before = point(index + 0.49);
    const angle =
      (Math.atan2(tip.y - before.y, tip.x - before.x) * 180) / Math.PI;
    return {
      curve: `M${start.x} ${start.y} A${rx} ${ry} 0 0 1 ${end.x} ${end.y}`,
      arrow: `translate(${tip.x} ${tip.y}) rotate(${angle})`,
    };
  });

  onMount(() => {
    const unregister = observeAmbient(diagram, () => {
      const trace = gsap.timeline({
        id: "resora:delivery-loop",
        paused: true,
        repeat: -1,
        defaults: { ease: "sine.inOut" },
      });
      diagram
        .querySelectorAll("[data-loop-highlight]")
        .forEach((edge, index) => {
          trace
            .to(edge, { opacity: 0.95, duration: 0.36 }, index * 0.79)
            .to(edge, { opacity: 0, duration: 0.56 }, index * 0.79 + 0.47);
        });
      return {
        pause: () => trace.pause(),
        resume: () => trace.resume(),
        revert: () => trace.revert(),
      };
    });
    const onPageHide = (event: PageTransitionEvent) => {
      if (!event.persisted) unregister();
    };
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      unregister();
    };
  });
</script>

<div class="loop" data-resora-loop>
  <p class="loop-title"><span>RESORA</span> Delivery Loop</p>
  <svg
    viewBox="0 0 600 370"
    class="loop-lines"
    bind:this={diagram}
    aria-hidden="true"
  >
    {#each segments as { curve, arrow }, index (index)}
      <g class="connection" class:feedback-edge={index === 5}>
        <path d={curve} class="edge" />
        <path d="m-6-4 6 4-6 4" transform={arrow} class="arrow" />
        <g data-loop-highlight opacity="0">
          <path d={curve} class="highlight" />
          <path d="m-6-4 6 4-6 4" transform={arrow} class="highlight" />
        </g>
      </g>
    {/each}
  </svg>
  <ol role="list" aria-label="Clockwise delivery stages">
    {#each nodes as node, index (node.label)}
      {@const position = point(index)}
      <li style:left={`${position.x / 6}%`} style:top={`${position.y / 3.7}%`}>
        {@render block(node, index, true)}
      </li>
    {/each}
  </ol>
</div>
<p class="feedback">{feedback}</p>
<dl class="compact-details">
  {#each nodes as node (node.label)}
    <div>
      <dt>{node.label}</dt>
      <dd>{node.detail}</dd>
    </div>
  {/each}
</dl>

<style>
  .loop {
    position: relative;
    aspect-ratio: 600 / 370;
    isolation: isolate;
  }
  .loop-title {
    position: absolute;
    inset: 50% auto auto 50%;
    translate: -50% -50%;
    text-align: center;
    inline-size: 33%;
    color: var(--color-ink);
    line-height: 1.15;
    font: 550 clamp(0.75rem, 2.5cqi, 1.25rem)/1.15 var(--font-display);
  }
  .loop-title span {
    display: block;
    margin-block-end: 0.18em;
    color: var(--flow-accent);
    font-size: 1.38em;
  }
  .loop-lines {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  path {
    fill: none;
    stroke: var(--flow-accent);
    stroke-width: 1.2;
    vector-effect: non-scaling-stroke;
  }
  .edge {
    opacity: 0.57;
  }
  .feedback-edge .edge,
  .feedback-edge .highlight:first-child {
    stroke-dasharray: 4 3;
    opacity: 0.88;
  }
  .arrow {
    opacity: 0.9;
  }
  .highlight {
    stroke-width: 2;
  }
  ol {
    list-style: none;
  }
  li {
    position: absolute;
    translate: -50% -50%;
    inline-size: 28%;
  }
  .feedback {
    margin-block: 0.65rem 0;
    color: var(--color-muted);
    font-size: 0.81rem;
  }
  .compact-details {
    display: none;
  }
  @container (width < 36rem) {
    .loop :global(.detail) {
      display: none;
    }
    .loop :global(.block) {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: baseline;
      gap: 0.24rem;
      padding: 0.38rem 0.34rem;
    }
    .loop :global(.ordinal) {
      margin: 0;
      font-size: 0.62rem;
    }
    .loop :global(.block p) {
      font-size: clamp(0.79rem, 3.7cqi, 1rem);
    }
    .compact-details {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem 0.9rem;
      border-block-start: 1px solid var(--color-line);
      padding-block-start: 0.62rem;
      margin-block-start: 0.75rem;
      font-size: 0.78rem;
      line-height: 1.4;
    }
    dt {
      font-weight: 700;
    }
    dd {
      color: var(--color-muted);
    }
  }
  @container (width < 17rem) {
    .loop {
      aspect-ratio: auto;
    }
    .loop-title,
    li {
      position: static;
      translate: none;
      inline-size: auto;
    }
    .loop-title {
      text-align: start;
      margin-block-end: 0.8rem;
    }
    .loop-title span {
      display: inline;
    }
    ol {
      display: grid;
      gap: 0.65rem;
    }
    .loop :global(.block),
    .loop :global(.detail) {
      display: block;
    }
    .loop-lines,
    .compact-details {
      display: none;
    }
  }
</style>
