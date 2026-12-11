<script setup lang="ts">
import SectionHeader from '@/components/molecules/SectionHeader.vue'

const paragraphs = [
  'I am Thierry, a full-stack developer from Luxembourg (living in Germany). Writing code pays my bills during the day and keeps me busy after hours. My passion lies in shaping beautiful experiences for people. I have a strong sense of privacy and ownership, which drives me to build and host my own services.',
  'Nearly all of my side projects revolve around one idea: owning your own data. I build what I need and publish it on GitHub for anyone to use. Everything is brewed with an overdose of caffeine.',
]
</script>

<template>
  <section id="about" class="scroll-mt-20 border-t border-dashed border-border py-16 lg:py-20">
    <SectionHeader title="About" />

    <div class="mt-8 flex max-w-[65ch] flex-col gap-5">
      <p
        v-for="(paragraph, i) in paragraphs"
        :key="i"
        class="text-lg leading-relaxed text-foreground-muted"
      >
        {{ paragraph }}
      </p>
    </div>
  </section>
</template>
