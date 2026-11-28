<script setup lang="ts">
import { computed } from 'vue'
import { highlightLines } from '~/utils/highlightLines'

const { code, lang = 'ts', path, startLine = 1, focus = [], caption } = defineProps<{
  code: string
  lang?: string
  path: string
  startLine?: number
  focus?: number[]
  caption?: string
}>()
const lines = computed(() => highlightLines(code.trimEnd(), lang).map((html, i) => ({
  number: startLine + i,
  html,
})))
</script>

<template>
  <figure class="snippet">
    <figcaption class="sr-only">
      {{ path }}<template v-if="caption">
        . {{ caption }}
      </template>
    </figcaption>
    <pre tabindex="0" :aria-label="path"><code><span v-for="line in lines" :key="line.number" class="snippet-line" :data-focus="focus.includes(line.number) || undefined"><span class="snippet-number" aria-hidden="true">{{ line.number }}</span><span v-html="line.html" /></span></code></pre>
  </figure>
</template>

<style scoped>
.snippet { margin: 0; min-width: 0; text-align: left; }
pre { margin: 0; padding: 24px 0; font: 28px/1.6 var(--font-mono); font-variant-ligatures: none; overflow: auto; max-height: 510px; background: var(--ui-bg-muted); border-radius: 0 0 12px 12px; }
.snippet-line { display: grid; grid-template-columns: 3ch minmax(0, 1fr); column-gap: 22px; padding: 0 24px; min-height: 1.6em; white-space: pre-wrap; overflow-wrap: anywhere; }
.snippet-number { display: inline-block; width: 3ch; margin-right: 22px; color: var(--ui-text-dimmed); user-select: none; }
.snippet-line[data-focus] { background: color-mix(in oklab, var(--ui-primary) 14%, transparent); }
pre:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 4px; }
</style>
