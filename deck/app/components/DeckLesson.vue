<script setup lang="ts">
/**
 * A learning card. The counter is drawn in ink cells, filled up to this
 * learning, like the verdict counters on the takeaways slide. The line is
 * hero type in plain ink: no eyebrow, no owner colour.
 */
const { n, total } = defineProps<{ n: number, total: number }>()
</script>

<template>
  <div class="lesson">
    <span class="count deck-fade" role="img" :aria-label="`Learning ${n} of ${total}`">
      <span v-for="cell in total" :key="cell" class="cell" :data-on="cell <= n || undefined" />
    </span>
    <p class="line deck-rise">
      <slot />
    </p>
  </div>
</template>

<style scoped>
.lesson {
  display: grid;
  gap: var(--deck-s-7);
}

.count {
  display: flex;
  gap: var(--deck-s-1);
}

.cell {
  width: 28px;
  height: 28px;
  box-shadow: inset 0 0 0 2px var(--ui-border-accented);
}

.cell[data-on] {
  background: var(--ui-text-highlighted);
  box-shadow: none;
}

.line {
  max-width: 16ch;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-hero);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
  text-wrap: balance;
}
</style>
