<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Item.Root variant="outline" class="max-w-xs">
  <Item.Media>
    <Spinner />
  </Item.Media>
  <Item.Content>
    <Item.Title>Processing payment</Item.Title>
  </Item.Content>
  <Item.Content class="flex-none">
    <span class="tabular-nums">$100.00</span>
  </Item.Content>
</Item.Root>
