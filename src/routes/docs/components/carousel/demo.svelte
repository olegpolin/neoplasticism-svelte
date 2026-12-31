<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const tones = ['tone-primary', 'bg-card', 'tone-accent', 'bg-card', 'tone-destructive'];
</script>

<Carousel.Root class="w-full max-w-48 sm:max-w-xs">
  <Carousel.Content>
    {#each tones as tone, i (i)}
      <Carousel.Item>
        <div class="flex aspect-square items-end border-3 p-6 text-4xl font-medium {tone}">
          {i + 1}
        </div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
