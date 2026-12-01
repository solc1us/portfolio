<script lang="ts">
  import { onMount } from "svelte";

  type Stage = {
    id: string;
    title: string;
    description: string;
    links: readonly { label: string; href: string; context: string }[];
  };

  let { stages }: { stages: readonly Stage[] } = $props();
  let active = $state(0);
  let ready = $state(false);
  let currentStage = $derived(stages[active]);
  onMount(() => {
    ready = true;
  });
</script>

{#snippet stageDetails(stage: Stage)}
  <p class="description">{stage.description}</p>
  <ul class="examples" role="list">
    {#each stage.links as link (link.href)}
      <li><a href={link.href}>{link.label}</a><span>{link.context}</span></li>
    {/each}
  </ul>
{/snippet}

<div class="stage-index">
  <ol class="stages" role="list" aria-label="Engineering stages">
    {#each stages as stage, index (stage.id)}
      <li class:current={ready && active === index}>
        <h3 id={`stage-${stage.id}`}>
          <span class="static-title" hidden={ready}>
            <span class="number" aria-hidden="true">
              0{index + 1}
            </span>{stage.title}
          </span>
          <button
            type="button"
            hidden={!ready}
            aria-pressed={active === index}
            aria-controls="approach-examples"
            onclick={() => {
              active = index;
            }}
          >
            <span class="number" aria-hidden="true">0{index + 1}</span>
            <span>{stage.title}</span>
          </button>
        </h3>
        {#if !ready}
          <div class="static-examples">{@render stageDetails(stage)}</div>
        {/if}
      </li>
    {/each}
  </ol>
  {#if ready}
    <section
      id="approach-examples"
      aria-labelledby={`stage-${currentStage.id}`}
      class="selection"
    >
      <p class="sr-only" aria-live="polite">
        {currentStage.title}: {currentStage.description}
      </p>
      {@render stageDetails(currentStage)}
    </section>
  {/if}
</div>

<style>
  .stage-index {
    --track-offset: clamp(2.5rem, 5vw, 4rem);
  }
  .stages,
  .examples {
    list-style: none;
  }
  .stages {
    border-block-end: 1px solid var(--color-line);
  }
  .stages > li {
    border-block-start: 1px solid var(--color-line);
    position: relative;
  }
  .stages > li::before {
    content: "";
    position: absolute;
    inset: -1px auto auto 0;
    width: calc(var(--track-offset) - 0.9rem);
    height: 1px;
    background: var(--color-accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--motion-micro) var(--motion-ease);
  }
  .stages > .current::before {
    transform: scaleX(1);
  }
  .static-title,
  button {
    display: grid;
    grid-template-columns: var(--track-offset) minmax(0, 1fr);
    align-items: center;
    inline-size: 100%;
    min-block-size: 3.4rem;
    padding: 0.5rem 0.25rem 0.5rem 0;
    text-align: start;
  }
  button {
    cursor: pointer;
    touch-action: manipulation;
  }
  button:hover,
  button[aria-pressed="true"] {
    color: var(--color-accent);
  }
  .number {
    color: var(--color-muted);
    font: 0.78rem/1 var(--font-detail);
    font-variant-numeric: tabular-nums;
  }
  .selection {
    border-inline-start: 2px solid var(--color-accent);
    margin-block-start: 1rem;
    padding: 0.15rem 0 0.1rem min(3.1rem, calc(var(--track-offset) - 0.5rem));
  }
  .static-examples {
    padding: 0 0 1rem var(--track-offset);
  }
  .description {
    max-inline-size: 60ch;
  }
  .examples {
    margin-block-start: 0.45rem;
  }
  .examples li {
    display: grid;
    gap: 0 0.85rem;
    align-items: baseline;
    grid-template-columns: minmax(0, max-content) minmax(0, 1fr);
  }
  .examples a {
    display: inline-flex;
    align-items: center;
    min-block-size: 2.75rem;
    color: var(--color-accent);
    font-weight: 650;
    font-size: 0.89rem;
  }
  .examples a:hover {
    color: var(--color-ink);
  }
  .examples li span {
    color: var(--color-muted);
    font-size: 0.85rem;
    line-height: 1.4;
  }
  [hidden] {
    display: none;
  }
  @media (max-width: 34rem) {
    .static-title,
    button {
      min-block-size: 2.95rem;
    }
    .selection {
      padding-inline-start: 0.85rem;
    }
    .static-examples {
      padding-inline-start: 0;
    }
    .examples li {
      display: block;
    }
    .examples li span {
      display: block;
    }
  }
</style>
