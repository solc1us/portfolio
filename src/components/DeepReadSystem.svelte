<script lang="ts">
  const request = [
    { label: "Browser", detail: "Web client" },
    { label: "Next.js proxy", detail: "Same-origin" },
    { label: "Express/tRPC", detail: "API" },
    { label: "Prisma", detail: "Data access" },
    { label: "PostgreSQL", detail: "Database" },
  ];
  const ingestion = [
    { label: "Admin trigger", detail: "Starts ingestion" },
    { label: "OpenAlex", detail: "Paper metadata" },
    { label: "Rule-based classifier", detail: "Estimates difficulty" },
  ];
  const serviceY = (i: number) => 62 + i * 8;
</script>

<figure class="system-figure">
  <figcaption>
    <span>DeepRead V1</span><span>Simplified system map</span>
  </figcaption>
  <svg class="diagram" viewBox="0 0 740 274" aria-hidden="true">
    <text class="flow-title" x="18" y="32">Reader request</text>
    {#each request as node, i}
      {@const x = 18 + i * 144}
      {@const y = serviceY(i)}
      <g data-piece>
        <path class="plate-edge" d={`M${x} ${y + 48}h120l-7 7h-113Z`} />
        <path class="plate" d={`M${x} ${y}h120v48h-120Z`} />
        <path class="corner" d={`M${x} ${y + 10}v-10h10`} />
        <text class="node-label" x={x + 10} y={y + 20}>{node.label}</text>
        <text class="node-note" x={x + 10} y={y + 36}>{node.detail}</text>
      </g>
      {#if i < request.length - 1}
        <path
          class="connector"
          data-connect
          pathLength="1"
          d={`M${x + 120} ${y + 24}h8l8 8h8m-4-4 4 4-4 4`}
        />
      {/if}
    {/each}
    <path class="divider" d="M18 169h704" />
    <text class="flow-title" x="18" y="195">Admin ingestion</text>
    {#each ingestion as node, i}
      {@const x = 18 + i * 241}
      <g data-piece>
        <path class="intake" d={`M${x} 211h190v44h-190Z`} />
        <text class="node-label" x={x + 11} y="229">{node.label}</text>
        <text class="node-note" x={x + 11} y="245">{node.detail}</text>
      </g>
      {#if i < ingestion.length - 1}
        <path
          class="connector"
          data-connect
          pathLength="1"
          d={`M${x + 190} 233h51m-5-4 5 4-5 4`}
        />
      {/if}
    {/each}
  </svg>
  <div class="stacked" aria-hidden="true">
    <div class="lane">
      <p>Reader request</p>
      <ol role="list">
        {#each request as node}<li>{node.label}</li>{/each}
      </ol>
    </div>
    <div class="lane">
      <p>Admin ingestion</p>
      <ol role="list">
        {#each ingestion as node}<li>{node.label}</li>{/each}
      </ol>
    </div>
  </div>
</figure>

<style>
  .system-figure {
    container-type: inline-size;
    border-block: 1px solid var(--color-line);
    margin: 0;
  }
  figcaption {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.35rem 1rem;
    padding-block: 0.6rem;
    color: var(--color-muted);
    font: 0.75rem/1.45 var(--font-detail);
  }
  .diagram {
    display: none;
    width: 100%;
    background: var(--color-canvas);
  }
  .flow-title,
  .node-label,
  .node-note {
    font-family: var(--font-detail);
  }
  .flow-title {
    fill: var(--sheet-accent, #d1ba95);
    font-size: 13px;
  }
  .node-label {
    fill: var(--color-ink);
    font-size: 14px;
    font-weight: 650;
  }
  .node-note {
    fill: var(--color-muted);
    font-size: 12px;
  }
  .plate {
    fill: var(--color-surface);
    stroke: var(--color-architectural);
  }
  .plate-edge {
    fill: color-mix(
      in srgb,
      var(--color-accent-strong) 20%,
      var(--color-surface)
    );
    stroke: var(--color-architectural);
  }
  .corner,
  .connector {
    fill: none;
    stroke: var(--sheet-accent, #d1ba95);
  }
  .connector {
    stroke-width: 1.4;
  }
  .divider,
  .intake {
    fill: none;
    stroke: var(--color-architectural);
    stroke-dasharray: 3 4;
  }
  .stacked {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
    padding-block: 0.25rem 1rem;
  }
  .lane {
    min-width: 0;
  }
  .lane p {
    color: var(--sheet-accent, #d1ba95);
    font-size: 0.77rem;
    font-weight: 650;
    margin-block-end: 0.45rem;
  }
  ol {
    display: grid;
    gap: 0.35rem;
    list-style: none;
  }
  li {
    border-inline-start: 1px solid var(--color-line);
    padding-inline-start: 0.5rem;
    font-size: 0.85rem;
    line-height: 1.4;
  }
  @container (min-width: 40rem) {
    .diagram {
      display: block;
    }
    .stacked {
      display: none;
    }
  }
</style>
