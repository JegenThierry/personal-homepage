<script setup lang="ts">
import type { SocialLink } from '@/data/site'
import { resolveLink } from '@/utils/link'

defineProps<{
  link: SocialLink
}>()
</script>

<template>
  <a
    v-bind="resolveLink(link.href, link.parts)"
    class="group flex items-center justify-between gap-4 border-b border-dashed border-border py-4 last:border-b-0"
  >
    <span class="flex items-center gap-4">
      <span class="w-20 shrink-0 text-mono-meta text-foreground-subtle">
        {{ link.label }}
      </span>
      <span class="text-base text-foreground transition-colors group-hover:text-brand-primary">
        {{ link.handle }}
      </span>
    </span>
    <span
      aria-hidden="true"
      class="font-mono text-sm leading-none text-foreground-subtle transition-colors group-hover:text-brand-primary"
    >
      -&gt;
    </span>
  </a>
</template>
