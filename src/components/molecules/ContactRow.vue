<script setup lang="ts">
import BracketLink from '@/components/atoms/BracketLink.vue'
import type { SocialLink } from '@/data/site'

defineProps<{
  link: SocialLink
}>()
</script>

<template>
  <div class="flex items-baseline gap-4 py-4">
    <span class="w-24 shrink-0 text-foreground-subtle">{{ link.label }}</span>
    <BracketLink :href="link.href" :mail="link.parts">{{ link.handle }}</BracketLink>
  </div>
</template>
