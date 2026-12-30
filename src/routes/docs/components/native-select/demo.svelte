<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root aria-label="Status">
  <NativeSelect.Option value="">Select status</NativeSelect.Option>
  <NativeSelect.Option value="todo">Todo</NativeSelect.Option>
  <NativeSelect.Option value="in-progress">In progress</NativeSelect.Option>
  <NativeSelect.Option value="done">Done</NativeSelect.Option>
  <NativeSelect.Option value="canceled">Canceled</NativeSelect.Option>
</NativeSelect.Root>
