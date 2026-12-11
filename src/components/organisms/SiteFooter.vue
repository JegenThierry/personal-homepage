<script setup lang="ts">
import BracketLink from '@/components/atoms/BracketLink.vue'
import { site } from '@/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-dashed border-border">
    <div
      class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-8 text-sm text-foreground-subtle sm:px-6 lg:px-8"
    >
      <p>© {{ year }} {{ site.domain }}, powered by coffee</p>
      <BracketLink href="#top">back to top</BracketLink>
    </div>
  </footer>
</template>
