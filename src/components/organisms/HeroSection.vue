<script setup lang="ts">
import BracketLink from '@/components/atoms/BracketLink.vue'
import TerminalPanel from '@/components/molecules/TerminalPanel.vue'
import { facts } from '@/data/facts'
import { socials } from '@/data/site'
</script>

<template>
  <section id="profile" class="scroll-mt-20 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
    <div class="grid items-end gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div>
        <h1
          class="font-display text-6xl font-bold uppercase leading-[0.88] tracking-[-0.035em] text-foreground sm:text-8xl lg:text-[7.5rem]"
        >
          Thierry<br />
          Jegen<span aria-hidden="true" class="text-brand-primary">_</span>
        </h1>

        <p class="mt-6 text-xl font-medium text-foreground sm:text-2xl">Full-stack developer</p>

        <p class="mt-3 max-w-[34rem] text-base leading-relaxed text-foreground-muted sm:text-lg">
          Developer by profession, coffee addict by passion. Building software on a caffeine
          overdose.
        </p>

        <ul class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <li v-for="link in socials" :key="link.label">
            <BracketLink :href="link.href" :mail="link.parts">
              {{ link.label }}
            </BracketLink>
          </li>
        </ul>
      </div>

      <TerminalPanel command="whoami" :lines="facts" />
    </div>
  </section>
</template>
