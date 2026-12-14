<script lang="ts">
  import type { Project } from "../content/projects";
  let { result }: { result: NonNullable<Project["result"]> } = $props();
</script>

<div class="result">
  <strong>{result.value}</strong>
  <div>
    <p>{result.label}</p>
    <p>{result.context}</p>
  </div>
</div>

<style>
  .result {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem clamp(0.8rem, 3vw, 1.65rem);
    border-inline-start: 2px solid var(--sheet-accent);
    padding: 0.65rem clamp(0.85rem, 2vw, 1.6rem);
    background: color-mix(in srgb, var(--sheet-accent) 8%, var(--color-canvas));
  }
  strong {
    color: var(--sheet-accent);
    font: 550 clamp(2.35rem, 5vw, 4rem)/1 var(--font-display);
    letter-spacing: -0.075em;
  }
  p:first-child {
    font-weight: 650;
  }
  p + p {
    color: var(--color-muted);
    font-size: 0.85rem;
  }
</style>
