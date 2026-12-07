<script setup lang="ts">
import { useColorMode, useCycleList } from '@vueuse/core'
import { computed, watchEffect } from 'vue'
import IconMonitor from '@/components/atoms/icons/IconMonitor.vue'
import IconMoon from '@/components/atoms/icons/IconMoon.vue'
import IconSun from '@/components/atoms/icons/IconSun.vue'

const mode = useColorMode({ emitAuto: true })

const { state, next } = useCycleList(['auto', 'light', 'dark'] as const, {
  initialValue: mode,
})

// useColorMode persists the choice and keeps the dark/light classes on
// <html> in sync (including auto -> system resolution).
watchEffect(() => {
  mode.value = state.value
})

const icons = { auto: IconMonitor, light: IconSun, dark: IconMoon }
const icon = computed(() => icons[state.value])
</script>

<template>
  <button
    type="button"
    :aria-label="`Theme: ${state}. Activate to switch mode.`"
    :title="`theme :: ${state}`"
    class="flex h-8 w-8 cursor-pointer items-center justify-center border border-transparent text-foreground-subtle transition-colors hover:border-border hover:text-brand-primary"
    @click="next()"
  >
    <component :is="icon" class="h-4 w-4" aria-hidden="true" />
  </button>
</template>
