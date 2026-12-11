<script setup lang="ts">
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import ContactRow from '@/components/molecules/ContactRow.vue'
import { socials } from '@/data/site'
</script>

<template>
  <section id="contact" class="scroll-mt-20 border-t border-dashed border-border py-16 lg:py-20">
    <SectionHeader title="Contact" />

    <p class="mt-4 max-w-[65ch] text-lg leading-relaxed text-foreground-muted">
      Happy to talk about freelance work, open source or anything you saw here.
    </p>

    <ul class="mt-8 max-w-2xl">
      <li
        v-for="link in socials"
        :key="link.label"
        class="border-b border-dashed border-border last:border-b-0"
      >
        <ContactRow :link="link" />
      </li>
    </ul>
  </section>
</template>
