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
      <span v-if="tone" class="snippet-tone" aria-hidden="true" />
      <span>{{ path }}</span>
      <span v-if="caption" class="sr-only">. {{ caption }}</span>
    </figcaption>
    <pre tabindex="0" :aria-label="path"><code><span v-for="line in lines" :key="line.number" class="snippet-line" :data-focus="focus.includes(line.number) || undefined"><span class="snippet-number" aria-hidden="true">{{ line.number }}</span><span v-html="line.html" /></span></code></pre>
  </figure>
</template>

<style scoped>
/* A code window. A failing or passing example carries one flat red or green
   cell in its tab and on its focus line. Without a tone the focus is plain ink. */
.snippet {
  --snippet-tone: var(--ui-text-toned);
  min-width: 0;
  margin: 0;
  overflow: hidden;
  text-align: left;
}

.snippet[data-tone='fail'] {
  --snippet-tone: var(--deck-fail);
}

.snippet[data-tone='pass'] {
  --snippet-tone: var(--deck-pass);
}

.snippet-tab {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding: var(--deck-s-3) var(--deck-s-4);
  border-bottom: 1px solid var(--ui-border);
  background: var(--ui-bg-muted);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  line-height: 1.2;
}

.snippet-tone {
  flex: none;
  width: 0.75em;
  height: 0.75em;
  background: var(--snippet-tone);
}

pre {
  max-height: 520px;
  margin: 0;
  padding: var(--deck-s-4) 0;
  overflow: auto;
  font-family: var(--font-mono);
  font-size: var(--snippet-fs, var(--deck-fs-small));
  font-variant-ligatures: none;
  line-height: 1.6;
}

.snippet-line {
  display: grid;
  grid-template-columns: 3ch minmax(0, 1fr);
  column-gap: var(--deck-s-4);
  min-height: 1.6em;
  padding: 0 var(--deck-s-4);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.snippet-number {
  color: var(--ui-text-dimmed);
  text-align: right;
  user-select: none;
}

.snippet-line[data-focus] {
  background: color-mix(in oklab, var(--snippet-tone) 12%, transparent);
  box-shadow: inset 4px 0 0 var(--snippet-tone);
}

pre:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: -2px;
}
</style>
