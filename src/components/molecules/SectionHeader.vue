<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <h2
    class="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl"
  >
    {{ title }}
  </h2>
</template>
