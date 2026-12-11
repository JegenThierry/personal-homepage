<script setup lang="ts">
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import SkillGroup from '@/components/molecules/SkillGroup.vue'
import { skills } from '@/data/skills'
</script>

<template>
  <section id="stack" class="scroll-mt-20 border-t border-dashed border-border py-16 lg:py-20">
    <SectionHeader title="Stack" />
    <div class="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
      <SkillGroup v-for="skill in skills" :key="skill.title" :skill="skill" />
    </div>
  </section>
</template>
