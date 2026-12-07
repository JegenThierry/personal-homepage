<script setup lang="ts">
import { resolveLink } from '@/utils/link'

withDefaults(
  defineProps<{
    href: string
    tone?: 'quiet' | 'muted'
  }>(),
  { tone: 'muted' },
)
</script>

<template>
  <a
    v-bind="resolveLink(href)"
    class="underline decoration-border decoration-dashed underline-offset-4 transition-colors hover:text-brand-primary hover:decoration-brand-primary"
    :class="tone === 'muted' ? 'text-foreground-muted' : 'text-inherit'"
  >
    <slot />
  </a>
</template>
