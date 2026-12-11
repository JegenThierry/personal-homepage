<script setup lang="ts">
import type { Fact } from '@/data/facts'

defineProps<{
  command: string
  lines: Fact[]
}>()
</script>

<template>
  <figure class="border border-border bg-surface-raised p-5 sm:p-6">
    <figcaption class="text-code text-foreground-subtle">
      <span aria-hidden="true" class="text-brand-primary">$ </span>{{ command }}
    </figcaption>
    <dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-code">
      <template v-for="line in lines" :key="line.label">
        <dt class="text-foreground-subtle">{{ line.label }}</dt>
        <dd class="text-foreground">{{ line.value }}</dd>
      </template>
    </dl>
  </figure>
</template>
