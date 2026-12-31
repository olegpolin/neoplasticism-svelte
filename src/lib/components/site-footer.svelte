<script lang="ts">
  import { siteConfig } from '#lib/config.js';
</script>

<footer
  class="flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted-foreground *:*:underline *:*:underline-offset-4 *:*:hover:text-foreground max-md:px-6"
>
  <p>
    Built by <a href="https://olegpolin.com" target="_blank">Oleg Polin</a> on top of
    <a href="https://shadcn-svelte.com" target="_blank">shadcn-svelte</a>.
  </p>
  <p><a href={siteConfig.github} target="_blank">Source on GitHub</a></p>
</footer>
