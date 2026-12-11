<script setup lang="ts">
import ProjectImage from '@/components/molecules/ProjectImage.vue'
import TechTag from '@/components/atoms/TechTag.vue'
import BracketLink from '@/components/atoms/BracketLink.vue'
import type { Project } from '@/data/projects'

defineProps<{
  project: Project
  flip?: boolean
}>()
</script>

<template>
  <article
    class="group grid gap-6"
    :class="project.screenshot ? 'items-center lg:grid-cols-2 lg:gap-12' : 'content-start'"
  >
    <ProjectImage
      v-if="project.screenshot"
      :project-image="project.screenshot"
      :project-name="project.name"
      :focus="project.screenshotFocus"
      :class="{ 'lg:order-2': flip }"
    />

    <div :class="{ 'lg:order-1': flip }" class="flex flex-col gap-3">
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3
          class="font-display font-bold tracking-tight text-foreground"
          :class="project.screenshot ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'"
        >
          {{ project.name }}
        </h3>
        <span class="text-sm tabular-nums text-foreground-subtle">
          {{ project.period }}
        </span>
      </div>

      <p class="font-medium text-brand-secondary">
        {{ project.tagline }}
      </p>
      <p class="max-w-xl leading-relaxed text-foreground-muted">
        {{ project.description }}
      </p>

      <ul class="mt-1 flex flex-wrap gap-2" aria-label="Built with">
        <li v-for="tag in project.stack" :key="tag">
          <TechTag :label="tag" />
        </li>
      </ul>

      <ul class="mt-2 flex flex-wrap gap-x-5 gap-y-2">
        <li v-for="link in project.links" :key="link.label">
          <BracketLink :href="link.href">{{ link.label }}</BracketLink>
        </li>
      </ul>
    </div>
  </article>
</template>
