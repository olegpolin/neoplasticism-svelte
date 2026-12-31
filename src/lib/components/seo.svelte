<script lang="ts">
  import { page } from '$app/state';
  import { siteConfig } from '#lib/config.js';

  let { title, description }: { title: string; description: string } = $props();
</script>

<svelte:head>
  <title>{title} - {siteConfig.name}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="{siteConfig.url}{page.url.pathname}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{siteConfig.url}{page.url.pathname}" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="{siteConfig.url}/showcase.png" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
