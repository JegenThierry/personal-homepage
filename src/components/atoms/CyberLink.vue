<script lang="ts" setup>
import { computed } from 'vue'
import { resolveLink } from '@/utils/link'
import type { MailAddress } from '@/utils/link'

const props = defineProps<{
  href: string
  mail?: MailAddress
}>()

const link = computed(() => resolveLink(props.href, props.mail))
</script>

<template>
  <a
    v-bind="link"
    class="group inline-flex items-center gap-1 text-foreground-muted transition-colors duration-200 hover:text-brand-primary"
  >
    <span aria-hidden="true" class="font-mono text-brand-primary">[</span>
    <span
      class="underline decoration-border decoration-dashed underline-offset-4 group-hover:decoration-brand-primary"
    >
      <slot />
    </span>
    <span aria-hidden="true" class="font-mono text-brand-primary">]</span>
  </a>
</template>
