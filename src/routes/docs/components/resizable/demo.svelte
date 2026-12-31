<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal" class="max-w-sm border-3 bg-card">
  <Resizable.Pane defaultSize={50}>
    <div class="flex h-72 items-center justify-center p-6">
      <span class="font-medium">One</span>
    </div>
  </Resizable.Pane>
  <Resizable.Handle aria-label="Resize" withHandle />
  <Resizable.Pane defaultSize={50}>
    <Resizable.PaneGroup direction="vertical">
      <Resizable.Pane defaultSize={35}>
        <div class="flex h-full items-center justify-center tone-accent p-6">
          <span class="font-medium">Two</span>
        </div>
      </Resizable.Pane>
      <Resizable.Handle aria-label="Resize" withHandle />
      <Resizable.Pane defaultSize={65}>
        <div class="flex h-full items-center justify-center p-6">
          <span class="font-medium">Three</span>
        </div>
      </Resizable.Pane>
    </Resizable.PaneGroup>
  </Resizable.Pane>
</Resizable.PaneGroup>
