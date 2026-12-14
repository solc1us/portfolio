<script lang="ts">
  let { index }: { index: number } = $props();
</script>

{#snippet person(
  x: number,
  y: number,
  jacket: "blue" | "light" | "sand",
  reach: "left" | "right" | "rest",
  lean: number,
  action: string,
  look?: string,
)}
  <g transform={`translate(${x} ${y})`} class={jacket}>
    <ellipse class="shadow" cx="1" cy="1" rx="12" ry="3" />
    <path class="leg" d="M-5-14h6L-3-1-10 0l-1-2 5-4Z" />
    <path class="leg far" d="M0-15h5l4 12 5 1v2H5L1-5Z" />
    <g transform={`rotate(${lean} 0 -17)`}>
      <path class="jacket" d="m-8-30 5-4h7l5 4-2 16-8 3-7-4Z" />
      <path class="fold" d="m-2-30 4 5 1 10m-7-17 4 4" />
      <g data-part={look}>
        <path class="skin" d="m-4-39 4-4 6 2 2 4-2 6-5 1-5-3Z" />
        <path class="hair" d="m-5-38 1-4 5-3 5 2 3 4-3 1-4-2-2 3-4 1Z" />
      </g>
      {#if reach === "right"}
        <g data-part={action}>
          <path class="sleeve" d="m6-29 6 7 9-4 2 4-10 7-9-7Z" />
          <path class="skin" d="m21-26 4-2 3 2-2 3-3 1Z" />
        </g>
        <path class="sleeve far" d="m-7-28 1 14-3 3-3-3 1-13Z" />
      {:else if reach === "left"}
        <g data-part={action}>
          <path class="sleeve" d="m-6-29-6 7-9-3-2 4 10 6 9-7Z" />
          <path class="skin" d="m-21-25-5-2-2 2 2 3 3 1Z" />
        </g>
        <path class="sleeve far" d="m7-28 4 13-2 4-4-1-1-15Z" />
      {:else}
        <path
          class="sleeve"
          d="m7-29 3 12-3 5-3-1 1-8m-12-8-4 11 2 5 4-2-1-7"
        />
      {/if}
    </g>
  </g>
{/snippet}

<svg class="drawing" viewBox="0 0 360 112" fill="none" aria-hidden="true">
  <g>
    <path class="edge" d="M20 74 91 97 337 60v7L91 105 20 82Z" />
    <path class="top" d="M20 74 266 37 337 60 91 97Z" />
    {#if index === 0}
      <path
        class="seam"
        d="m43 75 224-34m-201 41 224-34m-199 42 223-34m-168 28-52-16m108 7-53-16m110 8-53-16"
      />
    {:else if index === 1}
      <path
        class="seam"
        d="m46 74 57-9 28 9-57 9Zm196-28 27-4 42 13-28 4ZM185 80l75-11"
      />
    {:else if index === 2}
      <path
        class="seam"
        d="m50 74 76-11 44 12 80-12M83 85l54-8m62 5 94-14m-59-15 31-5 40 11"
      />
    {:else}
      <path class="seam" d="m44 75 222-34 48 16L92 91Zm33 3 28 7m164-37 26 8" />
    {/if}
  </g>
  <g data-layer-scene>
    {#if index === 0}
      {@render person(
        211,
        63,
        "light",
        "left",
        -3,
        "survey-arm",
        "survey-look",
      )}
      <g class="prop">
        <path d="M174 41v17m0-12-9 18m9-18 10 13" />
        <g data-part="instrument">
          <path class="hardware" d="m168 39 5-3 10 2v5l-6 2-9-2Z" />
        </g>
      </g>
      <g class="prop">
        <path class="measure-line" d="m92 79 66-10" />
        <g data-part="markers">
          <path
            class="measure-ticks"
            d="m94 76 1 5m12-6v3m12-5v3m13-5v3m13-5v3m11-7 1 7"
          />
        </g>
        <path class="paper" d="m124 70 12-2 7 3-12 2Z" />
      </g>
      {@render person(101, 76, "sand", "right", 17, "measure-arm")}
    {:else if index === 1}
      {@render person(205, 64, "light", "left", -7, "model-arm")}
      <g class="prop">
        <path d="M132 63v15m44-21v15m8-16v14" />
        <path class="hardware" d="m127 62 52-8 16 5-53 8Z" />
        <path class="paper" d="m141 61 26-4 13 3-27 4Z" />
        <path class="blueprint-lines" d="m150 60 9 2 12-2m-15-2 5 3m5-3-4 1" />
        <g data-part="model">
          <path class="paper" d="m172 51 7-3 7 2v7l-8 2-6-2Z" /><path
            d="m179 53 7-3m-7 3v6"
          />
        </g>
      </g>
      {@render person(108, 78, "blue", "right", 4, "point-arm")}
    {:else if index === 2}
      {@render person(242, 63, "sand", "left", -7, "connect-arm")}
      <g class="prop">
        <path d="M145 65v18m44-25v16m10-16v15m-67-4 4 11m-14-7v11" />
        <path class="hardware" d="m137 67 56-9 14 5-56 9Z" />
        <path class="hardware" d="m165 48 23-4v15l-23 4Z" />
        <path class="screen" d="m168 50 17-3v9l-17 3Z" />
        <g data-part="display-lines">
          <path class="blueprint-lines" d="m171 52 3 1 8-2m-10 5 8-2" />
        </g>
        <path class="paper" d="m151 66 15-3 7 2-15 3Z" />
        <g data-part="connector">
          <path class="hardware" d="m218 63 9-2 7 3-9 3Z" />
        </g>
      </g>
      <g transform="translate(132 80)" class="blue">
        <ellipse class="shadow" rx="12" ry="3" />
        <path class="leg" d="m-8-12 11-2 8 6-3 8H2l4-7-7-1-7 1Z" />
        <path class="jacket" d="m-9-25 6-5 8 3 1 15-10 3-6-5Z" />
        <path class="skin" d="m-6-38 4-3 7 3 1 7-5 4-6-3Z" />
        <path class="hair" d="m-7-34-1-5 5-3 7 2 2 4-5-1-3 3Z" />
        <g data-part="key-far">
          <path class="sleeve far" d="m2-26 4 1 7 6 8-2 1 3-10 4-10-7Z" />
          <path class="skin" d="m20-21 4-1 3 2-3 3-3-1Z" />
        </g>
        <g data-part="key-near">
          <path class="sleeve" d="m2-25 7 7 12-1 1 4-14 3-10-7Z" /><path
            class="skin"
            d="m21-19 5-1 3 2-2 4-5-1Z"
          />
        </g>
      </g>
    {:else}
      <g transform="translate(254 66)" class="blue">
        <ellipse class="shadow" rx="15" ry="3" />
        <path class="leg" d="m-2-13 9 1 5 9 8 1-1 3H9L4-5-3 1h-10l-1-3 8-2Z" />
        <path class="jacket" d="m-15-25 5-4 10 4 6 11-9 4-8-8Z" />
        <path class="skin" d="m-19-36 4-3 6 3 2 6-5 4-6-3Z" />
        <path class="hair" d="m-21-33 1-6 5-2 6 3 1 4-4-1-3 3-4 1Z" />
        <g data-part="assembly-arm">
          <path class="sleeve" d="m-11-25-8 5-9 1-1 4 12 1 10-6Z" />
          <path class="skin" d="m-27-19-5-2-3 3 1 3h6Z" />
        </g>
      </g>
      <g class="prop">
        <path class="hardware" d="m190 56 39-6 15 5v14l-38 6-16-5Z" />
        <path d="m190 56 16 5 38-6m-38 6v14m7-11 24-4" />
        <g data-part="final-component">
          <path class="paper" d="m198 55 29-5 7 2-28 5Z" /><path
            d="m207 53 4 1 11-2"
          />
        </g>
      </g>
      {@render person(117, 76, "light", "right", 3, "check-arm", "check-look")}
      <g class="prop" data-part="checklist">
        <path class="paper" d="m138 47 12-3 5 9-12 4Z" /><path
          d="m142 49 6-1m-5 4 6-2"
        />
      </g>
    {/if}
  </g>
</svg>

<style>
  .drawing {
    display: block;
    width: 100%;
    overflow: visible;
  }
  .top {
    fill: var(--layer-top, var(--color-surface));
    stroke: var(--layer-line, var(--color-architectural));
  }
  .edge {
    fill: var(--color-canvas);
    stroke: var(--layer-line, var(--color-architectural));
  }
  .seam {
    stroke: var(--layer-seam, var(--color-accent-strong));
    opacity: 0.58;
  }
  .shadow {
    fill: #101721;
    opacity: 0.68;
  }
  .blue {
    --coat: #78a8cb;
  }
  .light {
    --coat: #aebfcf;
  }
  .sand {
    --coat: #b4987c;
  }
  .jacket,
  .sleeve {
    fill: var(--coat);
    stroke: #111a27;
    stroke-width: 0.95;
    stroke-linejoin: round;
  }
  .leg {
    fill: #33485d;
    stroke: #111923;
    stroke-width: 0.9;
  }
  .far {
    fill: color-mix(in srgb, var(--coat, #7896ac) 68%, #172331);
  }
  .leg.far {
    fill: #28394c;
  }
  .fold {
    stroke: #26394a;
    stroke-width: 0.8;
    opacity: 0.75;
  }
  .skin {
    fill: #c6a085;
    stroke: #39353b;
    stroke-width: 0.65;
  }
  .hair {
    fill: #253042;
    stroke: #141d28;
    stroke-width: 0.55;
  }
  .prop {
    stroke: #a1b8ca;
    stroke-width: 1;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .hardware {
    fill: #304358;
  }
  .paper {
    fill: #a5bfce;
    stroke: #59738a;
  }
  .screen {
    fill: #76a4c8;
    stroke: none;
  }
  .measure-line,
  .measure-ticks {
    stroke: #e2bd8f;
  }
  .measure-line {
    stroke-dasharray: 3 2;
  }
  .blueprint-lines {
    stroke: #2e5067;
    stroke-width: 0.85;
  }
</style>
