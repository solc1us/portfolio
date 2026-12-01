<script lang="ts">
  import { onMount, tick } from "svelte";
  import { gsap } from "gsap";
  import { projectPath, type Project } from "../content/projects";
  import DeepReadSystem from "../components/DeepReadSystem.svelte";

  let { projects }: { projects: readonly Project[] } = $props();
  let enhanced = $state(false);
  let selected = $state(0);
  let activeView = $state(0);
  let preview = $state<HTMLElement>();
  let timeline: gsap.core.Timeline | undefined;
  let preference: MediaQueryList;
  let revision = 0;
  let project = $derived(projects[selected]);
  let view = $derived(project.views[activeView]);
  const folio = (index: number) => String(index + 1).padStart(2, "0");

  function interrupt() {
    timeline?.revert();
    timeline = undefined;
  }

  onMount(() => {
    preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", interrupt);
    enhanced = true;
    return () => {
      revision++;
      interrupt();
      preference.removeEventListener("change", interrupt);
    };
  });

  async function transform(mode: "project" | "view", direction: number) {
    const change = ++revision;
    interrupt();
    await tick();
    if (change !== revision || preference.matches || !preview) return;
    const heading = preview.querySelectorAll("[data-heading]");
    const treatment = preview.querySelector("[data-treatment]");
    const pieces = preview.querySelectorAll("[data-piece]");
    const connectors = preview.querySelectorAll("[data-connect]");
    timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (mode === "project") {
      timeline.from(
        heading,
        { y: 13 * direction, opacity: 0.55, duration: 0.36, stagger: 0.045 },
        0,
      );
    }
    if (treatment)
      timeline.from(
        treatment,
        { y: 9 * direction, opacity: 0.48, duration: 0.37 },
        0.035,
      );
    if (pieces.length)
      timeline.from(
        pieces,
        { y: 6, opacity: 0.45, duration: 0.28, stagger: { amount: 0.12 } },
        0.075,
      );
    if (connectors.length) {
      timeline
        .set(connectors, { strokeDasharray: "1 1" }, 0)
        .fromTo(
          connectors,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.28, stagger: { amount: 0.12 } },
          0.1,
        );
    }
  }

  function select(index: number) {
    if (index === selected) return;
    const direction = Math.sign(index - selected);
    selected = index;
    activeView = 0;
    void transform("project", direction);
  }

  function showView(index: number) {
    if (index === activeView) return;
    const direction = Math.sign(index - activeView);
    activeView = index;
    void transform("view", direction);
  }
</script>

<section id="work" aria-labelledby="work-heading" class:enhanced>
  <div class="archive-header">
    <h2 id="work-heading">Selected Work<span aria-hidden="true">.</span></h2>
    <p>
      Projects across product delivery, independent development, and research.
    </p>
  </div>
  <div class="archive-layout">
    <div class="index">
      <p class="index-label" hidden={!enhanced}>
        Project index<span>{projects.length} projects</span>
      </p>
      <ol role="list">
        {#each projects as item, i (item.slug)}
          <li
            class:chosen={enhanced && selected === i}
            style:--project-accent={item.accent}
          >
            <div class="index-row">
              <button
                type="button"
                hidden={!enhanced}
                aria-pressed={selected === i}
                aria-controls="archive-preview"
                onclick={() => select(i)}
              >
                <span class="folio" aria-hidden="true">{folio(i)}</span>
                <span>{item.shortTitle ?? item.title}</span>
              </button>
              <a
                class="index-link"
                href={projectPath(item.slug)}
                aria-label={`Read ${item.title} case study`}
              >
                <span hidden={enhanced}>{item.title}</span>
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M5 15 15 5M7 5h8v8"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                </svg>
              </a>
            </div>
            <div class="fallback" hidden={enhanced}>
              <p class="status">{item.status}</p>
              <p>{item.summary}</p>
              <p class="fallback-role">{item.role}</p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
    {#if enhanced}
      <article
        id="archive-preview"
        class="preview"
        bind:this={preview}
        aria-labelledby="archive-project-title"
        style:--sheet-accent={project.accent}
      >
        <p class="sr-only" aria-live="polite" aria-atomic="true">
          {project.title}. {project.status}{project.views.length > 1 && view
            ? `. ${view.label} view.`
            : ""}
        </p>
        <div class="sheet-header" aria-hidden="true">
          <span>Project folio</span><span>
            {folio(selected)} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <div class="sheet-heading" data-heading>
          <p class="status"><span aria-hidden="true"></span>{project.status}</p>
          <h3 id="archive-project-title">{project.title}</h3>
          <p class="subtitle">{project.subtitle}</p>
        </div>
        <div class="project-summary" data-heading>
          <div class="brief">
            {#if project.slug === "fall-detection"}
              <p class="research-question">
                How could fall detection support elderly care?
              </p>
            {/if}
            <p>{project.summary}</p>
            {#if project.slug === "alumni-attendance"}
              <ul class="scope" role="list" aria-label="Platform scope">
                <li>Events</li>
                <li>QR attendance</li>
                <li>Alumni engagement</li>
              </ul>
            {/if}
          </div>
          <dl>
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
          </dl>
        </div>
        {#if project.views.length > 1}
          <div
            class="view-switch"
            role="group"
            aria-label={`${project.title} perspectives`}
          >
            {#each project.views as option, i (option.kind)}
              <button
                type="button"
                aria-pressed={i === activeView}
                aria-controls="archive-view"
                onclick={() => showView(i)}
              >
                {option.label}
              </button>
            {/each}
          </div>
        {/if}
        {#if view}
          <div id="archive-view" class="treatment" data-treatment>
            {#if project.slug === "deepread" && view.kind === "engineering"}
              <DeepReadSystem />
              <p class="note diagram-note">{view.description}</p>
            {:else if project.slug === "resora" && view.kind === "workflow"}
              <h4>{view.label}</h4>
              <ol
                class="workflow"
                role="list"
                aria-label="QR attendance delivery sequence"
              >
                {#each ["Implement", "Delegate", "Review"] as stage, i}
                  <li data-piece>
                    <span aria-hidden="true">{folio(i)}</span>{stage}
                  </li>
                {/each}
              </ol>
              <p class="note">{view.description}</p>
            {:else}
              <h4>{view.kind === "product" ? "Reading in V1" : view.label}</h4>
              <p class="note">{view.description}</p>
            {/if}
          </div>
        {:else if project.vision}
          <aside
            class="vision"
            data-treatment
            aria-labelledby="archive-vision-heading"
          >
            <h4 id="archive-vision-heading">Product vision</h4>
            <p>{project.vision}</p>
          </aside>
        {/if}
        <div class="sheet-footer">
          <a
            href={projectPath(project.slug)}
            aria-label={`Open ${project.title} case study`}
          >
            Read the case study <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    {/if}
  </div>
</section>

<style>
  section {
    border-block-start: 1px solid var(--color-line);
    padding-block: clamp(1.75rem, 4vw, 3.5rem) var(--section-space);
  }
  .archive-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: end;
    gap: 0.65rem 2rem;
    margin-block-end: clamp(1.25rem, 4vw, 2.75rem);
  }
  .archive-header h2 {
    font-size: clamp(2.55rem, 5.3vw, 5.1rem);
    font-weight: 550;
    letter-spacing: -0.075em;
    line-height: 0.95;
  }
  .archive-header h2 span {
    color: var(--color-accent);
  }
  .archive-header p {
    max-width: 35ch;
    color: var(--color-muted);
    font-size: 0.93rem;
    line-height: 1.5;
  }
  .archive-layout {
    display: grid;
    gap: clamp(1rem, 2.9vw, 2.7rem);
    align-items: start;
  }
  .index {
    min-inline-size: 0;
  }
  .index ol {
    list-style: none;
  }
  .index li {
    border-block-start: 1px solid var(--color-line);
  }
  .index li:last-child {
    border-block-end: 1px solid var(--color-line);
  }
  .index-label {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 0.67rem;
    color: var(--color-muted);
    font: 0.75rem/1.5 var(--font-detail);
  }
  .index-row {
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    position: relative;
  }
  .chosen .index-row {
    background: #232b22;
  }
  .chosen .index-row::before {
    content: "";
    position: absolute;
    inset: 0.6rem auto 0.6rem 0;
    border-inline-start: 2px solid var(--project-accent);
    pointer-events: none;
  }
  .index-row button {
    display: grid;
    grid-template-columns: 1.7rem 1fr;
    gap: 0.58rem;
    align-items: center;
    min-inline-size: 0;
    flex: 1;
    text-align: start;
    cursor: pointer;
    min-block-size: 2.75rem;
    padding: 0.5rem 0.55rem 0.5rem 0.68rem;
    font: 560 clamp(0.94rem, 1.5vw, 1.25rem)/1.15 var(--font-display);
    touch-action: manipulation;
  }
  .index-row button:hover,
  .index-row button[aria-pressed="true"] {
    color: var(--project-accent);
  }
  .folio {
    font: 0.72rem/1 var(--font-detail);
    color: var(--color-muted);
    font-variant-numeric: tabular-nums;
  }
  .index-link {
    display: inline-flex;
    align-items: center;
    min-block-size: 2.75rem;
    font-weight: 650;
  }
  .enhanced .index-link {
    flex: 0 0 2.75rem;
    justify-content: center;
    color: var(--color-muted);
  }
  .enhanced .index-link:hover {
    color: var(--project-accent);
  }
  .index-link svg {
    display: none;
    inline-size: 0.9rem;
  }
  .enhanced .index-link svg {
    display: block;
  }
  .fallback {
    max-inline-size: 65ch;
    padding-block: 0.15rem 1.15rem;
  }
  .fallback-role {
    color: var(--color-muted);
    font-size: 0.86rem;
    margin-block-start: 0.25rem;
  }
  .fallback .status {
    color: var(--project-accent);
  }
  .status {
    color: var(--sheet-accent);
    display: flex;
    align-items: center;
    gap: 0.48rem;
    font-size: 0.78rem;
    font-weight: 650;
  }
  .status span {
    inline-size: 0.35rem;
    block-size: 0.35rem;
    background: currentColor;
    flex: none;
  }
  .preview {
    min-inline-size: 0;
    padding: 0 clamp(1rem, 3vw, 2.4rem);
    border: 1px solid
      color-mix(in srgb, var(--sheet-accent), var(--color-line) 72%);
    background: color-mix(in srgb, var(--sheet-accent) 5%, var(--color-canvas));
  }
  .sheet-header {
    display: flex;
    justify-content: space-between;
    gap: 0.6rem;
    padding-block: 0.65rem;
    border-block-end: 1px solid var(--color-line);
    color: var(--color-muted);
    font: 0.75rem/1.4 var(--font-detail);
  }
  .sheet-heading {
    padding-block-start: clamp(0.95rem, 2.6vw, 1.8rem);
  }
  .sheet-heading h3 {
    margin-block: 0.4rem 0.25rem;
    font-size: clamp(2.2rem, 5vw, 4.5rem);
    line-height: 0.98;
    letter-spacing: -0.065em;
    font-weight: 550;
    max-inline-size: 19ch;
    text-wrap: balance;
  }
  .subtitle {
    color: var(--color-muted);
    font-size: clamp(0.87rem, 1.5vw, 1.05rem);
  }
  .project-summary {
    display: grid;
    gap: 0.9rem 1.7rem;
    align-items: start;
    margin-block: 1.1rem 1.35rem;
  }
  .brief {
    max-inline-size: 51ch;
    line-height: 1.55;
  }
  .research-question {
    border-inline-start: 2px solid var(--sheet-accent);
    padding-inline-start: 0.75rem;
    margin-block-end: 0.7rem;
    font: 550 var(--type-lead)/1.35 var(--font-display);
  }
  .scope {
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    gap: 0.3rem 1rem;
    border-block-start: 1px solid var(--color-line);
    padding-block-start: 0.55rem;
    margin-block-start: 0.9rem;
    color: var(--sheet-accent);
    font: 0.82rem/1.4 var(--font-detail);
  }
  dt {
    font: 0.75rem/1.5 var(--font-detail);
    color: var(--color-muted);
  }
  dd {
    margin-block-start: 0.2rem;
    font-size: 0.89rem;
    line-height: 1.45;
  }
  .view-switch {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.1rem;
    border-block-start: 1px solid var(--color-line);
  }
  .view-switch button {
    min-block-size: 2.75rem;
    padding-inline: 0.28rem;
    border-block-end: 2px solid transparent;
    color: var(--color-muted);
    font-size: 0.92rem;
    font-weight: 650;
    cursor: pointer;
    touch-action: manipulation;
  }
  .view-switch button:hover,
  .view-switch button[aria-pressed="true"] {
    color: var(--sheet-accent);
  }
  .view-switch button[aria-pressed="true"] {
    border-block-end-color: var(--sheet-accent);
  }
  .treatment,
  .vision {
    padding-block: 1rem 1.15rem;
  }
  .treatment:not(.view-switch + .treatment),
  .vision {
    border-block-start: 1px solid var(--color-line);
  }
  h4 {
    color: var(--sheet-accent);
    font: 600 0.9rem/1.35 var(--font-display);
    margin-block-end: 0.48rem;
  }
  .vision {
    border-inline-start: 2px solid var(--sheet-accent);
    padding-inline-start: 1rem;
    margin-block: 0.35rem 0.9rem;
  }
  .vision p,
  .note {
    color: var(--color-muted);
    max-inline-size: 65ch;
    font-size: 0.88rem;
    line-height: 1.55;
  }
  .diagram-note {
    margin-block-start: 0.65rem;
  }
  .workflow {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    list-style: none;
    gap: 0.52rem;
    margin-block: 0.45rem 0.65rem;
  }
  .workflow li {
    min-width: 0;
    padding-block: 0.5rem;
    border-block-start: 1px solid var(--color-line);
    color: var(--color-ink);
    font: 550 clamp(0.8rem, 1.9vw, 1.12rem)/1.15 var(--font-display);
  }
  .workflow li:not(:last-child)::after {
    content: "";
    float: inline-end;
    width: 0.8rem;
    height: 0.5rem;
    margin: 0.3rem 0.35rem 0 0;
    background: var(--sheet-accent);
    clip-path: polygon(
      0 38%,
      65% 38%,
      65% 0,
      100% 50%,
      65% 100%,
      65% 62%,
      0 62%
    );
  }
  .workflow li span {
    display: block;
    margin-block-end: 0.25rem;
    color: var(--sheet-accent);
    font: 0.68rem/1.2 var(--font-detail);
  }
  .sheet-footer {
    margin-block-start: 0.1rem;
    padding-block: 0.25rem;
    border-block-start: 1px solid var(--color-line);
  }
  .sheet-footer a {
    display: inline-flex;
    min-block-size: 2.75rem;
    align-items: center;
    gap: 0.65rem;
    color: var(--sheet-accent);
    font-size: 0.94rem;
    font-weight: 650;
  }
  .sheet-footer a:hover {
    color: var(--color-ink);
  }
  .index-label[hidden],
  .index-row [hidden],
  .fallback[hidden] {
    display: none;
  }
  @media (min-width: 57rem) {
    .enhanced .archive-layout {
      grid-template-columns: minmax(0, 3.3fr) minmax(0, 8.7fr);
    }
    .index-row button {
      min-block-size: 3.75rem;
    }
    .project-summary {
      grid-template-columns: minmax(0, 1fr) minmax(8rem, 0.45fr);
    }
  }
</style>
