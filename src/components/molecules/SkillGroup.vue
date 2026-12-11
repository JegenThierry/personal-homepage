<script setup lang="ts">
import TechTag from '@/components/atoms/TechTag.vue'
import type { Skill } from '@/data/skills'

defineProps<{
  skill: Skill
}>()
</script>

<template>
  <div class="flex h-full flex-col gap-4">
    <div class="flex flex-col gap-1">
      <h3 class="font-display text-xl font-bold tracking-tight text-foreground">
        {{ skill.title }}
      </h3>
      <p class="leading-relaxed text-foreground-muted">
        {{ skill.description }}
      </p>
    </div>

    <ul class="mt-auto flex flex-wrap gap-2" :aria-label="`${skill.title} technologies`">
      <li v-for="keyword in skill.keywords" :key="keyword">
        <TechTag :label="keyword" />
      </li>
    </ul>
  </div>
</template>
