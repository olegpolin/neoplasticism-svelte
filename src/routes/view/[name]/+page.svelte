<script lang="ts">
  import { siteConfig } from '#lib/config.js';
  import type { PageProps } from './$types';

  let { data, params }: PageProps = $props();
</script>

<svelte:head>
  <title>{params.name} - {siteConfig.name}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<data.Block />
