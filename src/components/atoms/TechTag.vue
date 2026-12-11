<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <span
    class="inline-block border border-border-subtle px-2 py-0.5 text-code-sm text-foreground-muted"
  >
    {{ label }}
  </span>
</template>
