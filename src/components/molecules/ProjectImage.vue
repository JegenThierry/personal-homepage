<script setup lang="ts">
withDefaults(
  defineProps<{
    projectImage: string
    projectName: string
    focus?: 'top' | 'center'
  }>(),
  { focus: 'top' },
)
</script>

<template>
  <div class="aspect-video overflow-hidden border border-border bg-surface-muted">
    <img
      :src="projectImage"
      :alt="`Screenshot of ${projectName}`"
      loading="lazy"
      decoding="async"
      class="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
      :class="focus === 'center' ? 'object-center' : 'object-top'"
    />
  </div>
</template>
