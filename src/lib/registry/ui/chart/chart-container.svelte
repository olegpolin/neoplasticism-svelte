<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import ChartStyle from './chart-style.svelte';
  import { setChartContext, type ChartConfig } from './chart-utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  const uid = $props.id();

  let {
    ref = $bindable(null),
    id = uid,
    class: className,
    children,
    config,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    config: ChartConfig;
  } = $props();

  const chartId = $derived(`chart-${id || uid.replace(/:/g, '')}`);

  setChartContext({
    get id() {
      return chartId;
    },
    get config() {
      return config;
    },
  });
</script>

<div
  bind:this={ref}
  data-chart={chartId}
  data-slot="chart"
  class={cn(
    'flex aspect-video justify-center overflow-visible text-xs tabular-nums',
    // Grid lines are hairlines, and the line the marks stand on is ink.
    '[&_.lc-grid-x-rule]:stroke-foreground/15 [&_.lc-grid-y-rule]:stroke-foreground/15',
    '[&_.lc-grid-x-radial-circle]:stroke-foreground/15 [&_.lc-grid-x-radial-line]:stroke-foreground/15',
    '[&_.lc-grid-y-radial-circle]:stroke-foreground/15 [&_.lc-grid-y-radial-line]:stroke-foreground/15',
    '[&_.lc-rule-x-line:not(.lc-grid-x-rule)]:stroke-input [&_.lc-rule-x-line:not(.lc-grid-x-rule)]:stroke-2',
    '[&_.lc-rule-y-line:not(.lc-grid-y-rule)]:stroke-input [&_.lc-rule-y-line:not(.lc-grid-y-rule)]:stroke-2',
    '[&_.lc-axis-rule]:stroke-0 [&_.lc-axis-tick]:stroke-0',
    // Hovering a point shows neither a line through it nor a ring, and keeps the other series.
    '[&_.lc-highlight-line]:stroke-0 [&_.lc-highlight-point]:stroke-transparent',
    '[&_.lc-area-path]:opacity-100 [&_.lc-highlight-point]:opacity-100 [&_.lc-spline-path]:opacity-100',
    // Text
    '[&_.lc-text]:text-xs [&_.lc-text-svg]:overflow-visible [&_text]:stroke-transparent',
    '[&_.lc-labels-text:not([fill])]:fill-foreground [&_.lc-labels-text]:font-medium',
    '[&_.lc-axis-tick-label]:fill-muted-foreground [&_.lc-axis-tick-label]:font-normal',
    // Legend
    '[&_.lc-legend-swatch-button]:items-center [&_.lc-legend-swatch-button]:gap-2',
    '[&_.lc-legend-swatch-group]:items-center [&_.lc-legend-swatch-group]:gap-4',
    '[&_.lc-legend-swatch]:size-3 [&_.lc-legend-swatch]:rounded-none [&_.lc-legend-swatch]:border [&_.lc-legend-swatch]:border-input',
    '[&_.lc-layout-svg-g]:fill-transparent [&_.lc-tooltip-rects-g]:fill-transparent',
    '[&_.lc-root-container]:w-full',
    className,
  )}
  {...restProps}
>
  <ChartStyle id={chartId} {config} />
  {@render children?.()}
</div>
