<script lang="ts">
  import BookmarkIcon from '@lucide/svelte/icons/bookmark';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<Toggle aria-label="Toggle bookmark" variant="outline" pressed>
  <BookmarkIcon class="group-aria-pressed/toggle:fill-current" />
  Bookmark
</Toggle>
