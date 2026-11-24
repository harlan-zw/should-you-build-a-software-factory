<script setup lang="ts">
import { computed } from 'vue'
import { highlightLines } from '~/utils/highlightLines'

const { code, lang = 'ts', path, startLine = 1, focus = [], caption, tone } = defineProps<{
  code: string
  lang?: string
  /** Shown in the editor tab. */
  path: string
  startLine?: number
  focus?: number[]
  caption?: string
  /** Marks the snippet as the failing or passing example. */
  tone?: 'fail' | 'pass'
}>()
const lines = computed(() => highlightLines(code.trimEnd(), lang).map((html, i) => ({
  number: startLine + i,
  html,
})))
</script>

<template>
  <figure class="snippet deck-panel" :data-tone="tone">
    <figcaption class="snippet-tab">
      <UIcon v-if="tone" :name="tone === 'pass' ? 'i-lucide-circle-check' : 'i-lucide-circle-x'" class="snippet-tone size-[26px] shrink-0" aria-hidden="true" />
      <span>{{ path }}</span>
      <span v-if="caption" class="sr-only">. {{ caption }}</span>
    </figcaption>
    <pre tabindex="0" :aria-label="path"><code><span v-for="line in lines" :key="line.number" class="snippet-line" :data-focus="focus.includes(line.number) || undefined"><span class="snippet-number" aria-hidden="true">{{ line.number }}</span><span v-html="line.html" /></span></code></pre>
  </figure>
</template>

<style scoped>
.snippet {
  min-width: 0;
  margin: 0;
  overflow: hidden;
  text-align: left;
}

.snippet-tab {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 26px;
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
  line-height: 1.2;
}

.snippet[data-tone='fail'] .snippet-tone {
  color: var(--deck-fail);
}

.snippet[data-tone='pass'] .snippet-tone {
  color: var(--deck-pass);
}

pre {
  max-height: 520px;
  margin: 0;
  padding: 22px 0;
  overflow: auto;
  font: 28px/1.6 var(--font-mono);
  font-variant-ligatures: none;
}

.snippet-line {
  display: grid;
  grid-template-columns: 3ch minmax(0, 1fr);
  column-gap: 22px;
  min-height: 1.6em;
  padding: 0 26px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.snippet-number {
  color: var(--ui-text-dimmed);
  text-align: right;
  user-select: none;
}

.snippet-line[data-focus] {
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  box-shadow: inset 4px 0 0 var(--deck-factory);
}

pre:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: -2px;
}
</style>
