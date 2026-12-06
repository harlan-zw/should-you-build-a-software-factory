<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Unattended agents will burn retries unless bounded.
 * Open dark canvas in DESIGN.md grammar: a 19-square-cell receipt strip above three
 * hairline-divided hard boundaries (zero boxed cards or decorative icon tiles).
 */
const runs = Array.from({ length: 19 }, (_, idx) => ({
  n: idx + 1,
  ok: idx === 18,
}))

defineSlide({
  title: 'Bound unattended work',
  chapter: 'Lessons',
  loop: 'factory',
})
</script>

<template>
  <DeckHeading size="md">
    Bound unattended work
  </DeckHeading>

  <div class="bound">
    <!-- Top receipt: 19 square cells on bare canvas -->
    <div class="receipt deck-rise" aria-label="1 issue took 19 runs: 18 failed before 1 pull request opened">
      <div class="nums">
        <span class="num"><b class="deck-fig">19</b> runs</span>
        <span class="num fail"><b class="deck-fig">18</b> failed</span>
        <span class="num ok"><b class="deck-fig">1</b> PR</span>
      </div>

      <div class="strip" aria-hidden="true">
        <span
          v-for="run in runs"
          :key="run.n"
          class="sq"
          :class="run.ok ? 'ok' : 'fail'"
        />
      </div>
    </div>

    <!-- Bottom three hairline boundaries (zero boxes) -->
    <ol class="rules" aria-label="Three boundaries: cap work and rounds (2 workers, 1 to 3 repair rounds by preset), cap blast radius (12 files and 300 lines balanced floor, sensitive paths go to a human), untrusted tier runs read-only with 0 Bash, 0 writes, and 0 MCP">
      <li class="rule deck-rise" :style="{ '--i': 0.25 }">
        <span class="deck-eyebrow">Cap work &amp; rounds</span>
        <p class="big-val">
          2 · 1–3 rounds
        </p>
        <span class="sub">workers · repair caps by preset</span>
      </li>

      <li class="rule deck-rise" :style="{ '--i': 0.45 }">
        <span class="deck-eyebrow">Cap blast radius</span>
        <p class="big-val">
          ≤12 files · ≤300 lines
        </p>
        <span class="sub">balanced floor · sensitive → <strong class="human">human</strong></span>
      </li>

      <li class="rule deck-rise" :style="{ '--i': 0.65 }">
        <span class="deck-eyebrow">Untrusted tier</span>
        <p class="big-val">
          0 Bash · 0 writes · 0 MCP
        </p>
        <DeckChip owner="neutral" mono size="meta">
          read-only
        </DeckChip>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.bound {
  display: grid;
  gap: var(--deck-s-8);
  width: 100%;
}

.receipt {
  display: grid;
  gap: var(--deck-s-5);
}

.nums {
  display: flex;
  align-items: baseline;
  gap: var(--deck-s-7);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}

.num b {
  margin-right: var(--deck-s-2);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-stat);
  line-height: 1;
}

.num.fail b {
  color: var(--deck-fail);
}

.num.ok b {
  color: var(--deck-pass);
}

.strip {
  display: grid;
  grid-template-columns: repeat(19, minmax(0, 1fr));
  gap: var(--deck-s-1);
}

.sq {
  display: block;
  height: 44px;
}

.sq.fail {
  border: 1px solid color-mix(in oklab, var(--deck-fail) 60%, transparent);
  background: color-mix(in oklab, var(--deck-fail) 20%, transparent);
}

.sq.ok {
  background: var(--deck-pass);
}

.rules {
  display: grid;
  grid-template-columns: 0.9fr 1.05fr 1.1fr;
  gap: var(--deck-s-6);
  padding-top: var(--deck-s-6);
  border-top: 1px solid var(--ui-border);
}

.rule {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--deck-s-4);
}

.big-val {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-body);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  white-space: nowrap;
}

.sub {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.human {
  color: var(--deck-human);
  font-weight: 600;
}
</style>
