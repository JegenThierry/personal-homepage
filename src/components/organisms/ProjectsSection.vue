<script setup lang="ts">
import { computed } from 'vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import ProjectCard from '@/components/molecules/ProjectCard.vue'
import BracketLink from '@/components/atoms/BracketLink.vue'
import { projects } from '@/data/projects'
import { repository } from '@/data/repository'

const featured = computed(() => projects.filter((project) => project.screenshot))
const others = computed(() => projects.filter((project) => !project.screenshot))
</script>

<template>
  <section id="projects" class="scroll-mt-20 border-t border-dashed border-border py-16 lg:py-20">
    <SectionHeader title="Projects" />

    <div class="mt-10 flex flex-col gap-14 lg:gap-20">
      <ProjectCard
        v-for="(project, i) in featured"
        :key="project.id"
        :project="project"
        :flip="i % 2 === 1"
      />
    </div>

    <div
      v-if="others.length"
      class="mt-14 grid gap-10 border-t border-dashed border-border pt-10 sm:grid-cols-2 lg:mt-20 lg:gap-12"
    >
      <ProjectCard v-for="project in others" :key="project.id" :project="project" />
    </div>

    <p class="mt-12 text-foreground-muted">
      More on
      <BracketLink :href="repository.baseUrl">{{ repository.base }}</BracketLink>
    </p>
  </section>
</template>
