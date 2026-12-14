<script lang="ts">
  import type { ProjectSlug } from "../content/projects";
  import { workflows, type WorkflowNode } from "../content/workflows";
  import ResoraLoop from "./ResoraLoop.svelte";

  let { slug }: { slug: ProjectSlug } = $props();
  let workflow = $derived(workflows[slug]);
</script>

{#snippet wire(planned = false)}
  <svg viewBox="0 0 30 16" aria-hidden="true" data-flow-wire>
    <path class:dashed={planned} d="M1 8h26" />
    <path d="m22 3 5 5-5 5" />
  </svg>
{/snippet}

{#snippet block(node: WorkflowNode, index: number, numbered: boolean)}
  <div
    class="block"
    class:emphasis={node.emphasis}
    class:planned={workflow.layout === "modular" && index === 1}
    data-flow-node
  >
    {#if numbered}<span class="ordinal" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>{/if}
    <p>{node.label}</p>
    <span class="detail">{node.detail}</span>
  </div>
{/snippet}

<figure class="flow-figure {workflow.layout}" data-workflow={slug}>
  <figcaption>{workflow.caption}</figcaption>
  <div class="flow-body">
    {#if workflow.layout === "loop"}
      <ResoraLoop
        nodes={workflow.lanes[0].nodes}
        feedback={workflow.feedback}
        {block}
      />
    {:else}
      {#each workflow.lanes as lane, group}
        {#if group > 0 && workflow.handoff}
          <p class="handoff">
            <span class="handoff-wire">
              {@render wire(true)}
            </span>{workflow.handoff}
          </p>
        {/if}
        <div class="lane">
          {#if lane.label}<p class="lane-label">{lane.label}</p>{/if}
          <ol
            role="list"
            aria-label={lane.label}
            style:--count={lane.nodes.length}
          >
            {#each lane.nodes as node, index}
              <li>
                {@render block(node, index, workflow.layout === "turn")}
                {#if workflow.layout !== "modular" && index < lane.nodes.length - 1}
                  <span class="wire">{@render wire()}</span>
                {/if}
                {#if workflow.layout === "modular" && group < 2 && index === 0}
                  <span class="wire">{@render wire()}</span>
                {/if}
                {#if workflow.layout === "modular" && group !== 1 && index === 1}
                  <span class="branch" class:output={group === 2}>
                    <svg
                      viewBox="0 0 32 84"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      data-flow-wire
                    >
                      {#if group === 0}
                        <path class="dashed" d="M1 80h14V8h14" /><path
                          d="m24 3 5 5-5 5"
                        />
                      {:else}
                        <path class="dashed" d="M1 8h14v72h14" /><path
                          d="m24 75 5 5-5 4"
                        />
                      {/if}
                    </svg>
                  </span>
                {/if}
              </li>
            {/each}
          </ol>
          {#if workflow.layout === "modular" && group < 2}
            <div class="mobile-edges" aria-hidden="true">
              {#each [false, true] as planned}
                <svg
                  viewBox="0 0 12 40"
                  preserveAspectRatio="none"
                  data-flow-wire
                >
                  <path class:dashed={planned} d="M6 1v35" />
                  <path d="m2 32 4 5 4-5" />
                </svg>
              {/each}
            </div>
          {/if}
        </div>
      {/each}
      {#if workflow.layout === "modular"}
        <p class="sr-only">
          Initially, a webcam would send video to JULPA Core, which would issue
          a web alert. Planned connections would bring CCTV and IP camera video
          into JULPA Core and add WhatsApp Call as an alert channel.
        </p>
        <p class="feedback legend">
          <span>Solid: initial proposal</span><span>
            Dashed: planned integration
          </span>
        </p>
      {/if}
    {/if}
  </div>
</figure>

<style>
  .flow-figure {
    --flow-gap: clamp(1.2rem, 3.5cqi, 2.1rem);
    --flow-accent: var(--sheet-accent, var(--color-accent));
    container-type: inline-size;
    border-block-start: 1px solid var(--color-line);
    padding-block: 0.9rem 0.45rem;
  }
  figcaption {
    color: var(--flow-accent);
    font: 550 0.85rem/1.4 var(--font-detail);
    margin-block-end: 1rem;
  }
  .lane {
    min-inline-size: 0;
  }
  .lane-label {
    color: var(--color-muted);
    font: 550 0.83rem/1.35 var(--font-detail);
    margin-block-end: 0.45rem;
  }
  ol {
    display: grid;
    gap: var(--flow-gap);
    list-style: none;
  }
  li {
    position: relative;
    min-inline-size: 0;
  }
  .block {
    position: relative;
    min-block-size: 100%;
    border: 1px solid
      color-mix(in srgb, var(--flow-accent) 42%, var(--color-line));
    background: color-mix(in srgb, var(--flow-accent) 8%, var(--color-surface));
    padding: 0.54rem 0.58rem 0.65rem;
  }
  .block::after {
    content: "";
    position: absolute;
    inset: 100% -1px auto -1px;
    block-size: 5px;
    background: color-mix(
      in srgb,
      var(--flow-accent) 32%,
      var(--color-surface)
    );
    clip-path: polygon(0 0, 100% 0, calc(100% - 5px) 100%, 0 100%);
  }
  .block.emphasis {
    border-color: var(--flow-accent);
  }
  .block.planned {
    background: var(--color-canvas);
    border-style: dashed;
  }
  .block.planned::after {
    opacity: 0.42;
  }
  .block p {
    font: 650 clamp(0.94rem, 2.1cqi, 1.1rem)/1.2 var(--font-display);
  }
  .detail {
    display: block;
    margin-block-start: 0.24rem;
    color: var(--color-muted);
    font-size: 0.81rem;
    line-height: 1.38;
  }
  .ordinal {
    display: block;
    margin-block-end: 0.25rem;
    color: var(--flow-accent);
    font: 0.7rem/1.2 var(--font-detail);
  }
  .wire,
  .branch,
  .handoff-wire {
    display: grid;
    place-items: center;
  }
  .wire {
    position: absolute;
    inset: calc(100% + 2px) auto auto calc(50% - var(--flow-gap) / 2);
    inline-size: var(--flow-gap);
    block-size: calc(var(--flow-gap) - 2px);
    rotate: 90deg;
    pointer-events: none;
  }
  svg {
    width: 100%;
    height: auto;
    overflow: visible;
  }
  path {
    fill: none;
    stroke: var(--flow-accent);
    stroke-width: 1.45;
    vector-effect: non-scaling-stroke;
  }
  .dashed {
    stroke-dasharray: 3 3;
  }
  .turn ol {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .turn li:nth-child(1) {
    grid-area: 1 / 1;
  }
  .turn li:nth-child(2) {
    grid-area: 1 / 2;
  }
  .turn li:nth-child(3) {
    grid-area: 2 / 2;
  }
  .turn li:nth-child(4) {
    grid-area: 2 / 1;
  }
  .turn li:nth-child(5) {
    grid-area: 3 / 1;
  }
  .turn li:nth-child(6) {
    grid-area: 3 / 2;
  }
  .turn li:nth-child(2n + 1) .wire {
    inset: 50% auto auto 100%;
    translate: 0 -50%;
    rotate: 0deg;
  }
  .turn li:nth-child(3) .wire {
    inset: 50% 100% auto auto;
    rotate: 180deg;
  }
  .handoff,
  .feedback {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-muted);
    font-size: 0.81rem;
    line-height: 1.45;
    margin-block: 0.95rem 0.75rem;
  }
  .handoff-wire {
    inline-size: 1.5rem;
    flex: none;
  }
  .modular .lane ol {
    gap: 0.65rem;
  }
  .modular .lane + .lane {
    margin-block-start: var(--flow-gap);
  }
  .modular .lane {
    position: relative;
  }
  .modular .wire,
  .branch,
  .mobile-edges {
    display: none;
  }
  @container (width < 33rem) {
    .modular .lane ol,
    .mobile-edges {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.65rem;
    }
    .modular .lane li:only-child {
      grid-column: 1 / -1;
    }
    .modular .lane + .lane {
      margin-block-start: calc(var(--flow-gap) + 0.25rem);
    }
    .modular .lane:not(:first-child) .lane-label {
      text-align: center;
    }
    .mobile-edges {
      position: absolute;
      inset: calc(100% + 5px) 0 auto;
      display: grid;
      justify-items: center;
      pointer-events: none;
    }
    .mobile-edges svg {
      inline-size: 0.75rem;
      block-size: calc(var(--flow-gap) + 1.38rem);
    }
  }
  .legend {
    flex-wrap: wrap;
    gap: 0.3rem 1rem;
  }
  .legend span::before {
    content: "";
    display: inline-block;
    inline-size: 1rem;
    margin-inline-end: 0.35rem;
    vertical-align: middle;
    border-block-start: 1px solid var(--flow-accent);
  }
  .legend span + span::before {
    border-block-start-style: dashed;
  }
  @container (min-width: 33rem) {
    .lanes ol {
      grid-template-columns: repeat(var(--count), minmax(0, 1fr));
    }
    .wire,
    .turn li .wire,
    .turn li:nth-child(2n + 1) .wire {
      inset: 50% auto auto 100%;
      translate: 0 -50%;
      rotate: 0deg;
    }
    .turn ol {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .turn li:nth-child(3) {
      grid-area: 1 / 3;
    }
    .turn li:nth-child(4) {
      grid-area: 2 / 3;
    }
    .turn li:nth-child(5) {
      grid-area: 2 / 2;
    }
    .turn li:nth-child(6) {
      grid-area: 2 / 1;
    }
    .turn li:nth-child(3) .wire {
      inset: calc(100% + 2px) auto auto calc(50% - var(--flow-gap) / 2);
      rotate: 90deg;
      translate: none;
    }
    .turn li:nth-child(4) .wire,
    .turn li:nth-child(5) .wire {
      inset: 50% 100% auto auto;
      rotate: 180deg;
    }
    .modular .flow-body {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      column-gap: var(--flow-gap);
    }
    .legend {
      grid-column: 1 / -1;
    }
    .modular .lane + .lane {
      margin-block-start: 0;
    }
    .modular .lane ol {
      grid-template-rows: 4.55rem auto;
    }
    .modular .wire,
    .branch {
      display: grid;
    }
    .branch {
      position: absolute;
      inset: auto auto calc(100% - 2.3rem) 100%;
      inline-size: var(--flow-gap);
      block-size: 5.2rem;
      border: 0;
    }
    .branch.output {
      inset-inline: auto 100%;
    }
    .branch svg {
      display: block;
      height: 100%;
    }
  }
</style>
