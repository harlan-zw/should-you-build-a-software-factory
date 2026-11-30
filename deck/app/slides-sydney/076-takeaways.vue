<script setup lang="ts">
import { defineSlide } from '#imports'

const verdicts = [
  { icon: 'i-lucide-calendar-clock', title: 'Start with a scheduled task.', detail: 'In a tool you already use, on work where you know a good result.', evidence: '367 of 531 merges started on a schedule' },
  { icon: 'i-lucide-workflow', title: 'Build around a workflow you trust.', detail: 'When the same handoffs repeat every week.', evidence: 'One Review comment, a person merges' },
  { icon: 'i-lucide-wrench', title: 'Leave room to fix the factory.', detail: 'Keep developer time or an agent slot free for when it breaks.', evidence: '18 failed runs, a US$777 CI bill' },
]

defineSlide({
  title: 'Should you build one?',
  chapter: 'Your call',
  notes: `16:50 → 17:45

Give the verdict in three beats. Then return to the issue the audience sent.

Say
I'd start with a scheduled task in a tool I already use. Pick something I do often enough to know what a good result looks like.

I'd build a factory when I need that work to move through the same handoffs every week. Build around the workflow I already trust.

I'd also keep enough developer time or an agent slot free to fix the factory. The moment it breaks is when I need that capacity. Here's the one thing I'd do first.`,
})
</script>

<template>
  <DeckHeading size="md">
    Should you build one?
  </DeckHeading>
  <ol class="verdicts">
    <li v-for="(verdict, index) in verdicts" :key="verdict.title" class="verdict deck-panel deck-rise" :style="{ '--i': index }">
      <span class="verdict-n deck-num" aria-hidden="true">{{ index + 1 }}</span>
      <span class="verdict-icon"><UIcon :name="verdict.icon" aria-hidden="true" /></span>
      <strong>{{ verdict.title }}</strong>
      <span class="deck-label">{{ verdict.detail }}</span>
      <span class="evidence deck-source">{{ verdict.evidence }}</span>
    </li>
  </ol>
</template>

<style scoped>
.verdicts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.verdict {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 520px;
  padding: 48px 44px;
  overflow: hidden;
}

.verdict-n {
  position: absolute;
  right: 28px;
  bottom: -36px;
  color: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  font-size: 260px;
  line-height: 1;
}

.verdict-icon {
  display: grid;
  place-items: center;
  width: 104px;
  height: 104px;
  margin-bottom: 20px;
  border-radius: 26px;
  background: color-mix(in oklab, var(--deck-factory) 15%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--deck-factory) 30%, transparent);
  color: var(--deck-factory);
  font-size: 56px;
}

.verdict strong {
  position: relative;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 50px;
  font-weight: 650;
  line-height: 1.1;
  text-wrap: balance;
}

.evidence {
  position: relative;
  margin-top: auto;
}

.verdict .deck-label {
  position: relative;
  font-size: 30px;
}
</style>
