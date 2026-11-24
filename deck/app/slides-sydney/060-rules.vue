<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'
import routines from '../../../data/trees/today/.github/routines.yml?raw'

const schedule = routines.split('\n').slice(9).join('\n')
const number = new Intl.NumberFormat('en-AU')
const { routine } = snapshot.work

defineSlide({
  title: 'What the factory does on a schedule',
  chapter: 'How I run it',
  notes: `8:00 → 8:45

Point at propose. Then point to the real issue filed by CI review.

Say
The daily check-in runs at eight forty Sydney time. Propose means a finding can become work in GitHub. A Sentry check can bring a production error back to the queue. CI review filed this Unlighthouse issue. Here’s what happened.


If asked
I wanted this to fit GitHub, run on hardware I own, and use subscriptions I already pay for. I also wanted to be able to change models.
The repository config calls each recurring check a Routine. Report mode records findings. The controller supports Codex and OpenCode. Leaving it for months is a design goal. Stats counted 1,604 Routine runs and 540 candidates from 15 August to 23 November.

Sources
Saved daily check-in configuration and the scheduler in Harlan GitHub Agent.
data/factory/agent-2026-11-24.json
https://github.com/harlan-zw/harlan-agent-kit/blob/main/.github/routines.yml
https://github.com/harlan-zw/unlighthouse/issues/456`,
})
</script>

<template>
  <DeckHeading size="md">
    What the factory does on a schedule
  </DeckHeading>
  <div class="schedule">
    <div class="grid gap-10 deck-rise">
      <div>
        <p class="deck-num clock">
          08:40
        </p>
        <p class="mt-4 text-[40px] font-semibold text-highlighted">
          Daily check-in
        </p>
        <p class="deck-label">
          Sydney time, every day
        </p>
      </div>
      <dl class="stats">
        <div>
          <dt class="deck-label">
            Scheduled runs
          </dt>
          <dd class="deck-num text-[56px]">
            {{ number.format(routine.runs) }}
          </dd>
        </div>
        <div>
          <dt class="deck-label">
            Candidate issues
          </dt>
          <dd class="deck-num text-[56px] text-[var(--deck-factory)]">
            {{ number.format(routine.candidates) }}
          </dd>
        </div>
      </dl>
      <p class="deck-source -mt-4">
        Agent Stats · 15 Aug to 23 Nov 2026
      </p>
    </div>
    <div class="grid gap-6 deck-rise" :style="{ '--i': 1 }">
      <DeckSnippet :code="schedule" lang="yaml" path=".github/routines.yml" :start-line="10" :focus="[14, 16]" caption="Saved schedule for a daily check-in in propose mode" />
      <p class="deck-label">
        CI review filed
        <a href="https://github.com/harlan-zw/unlighthouse/issues/456" target="_blank" rel="noopener noreferrer" class="deck-link">Unlighthouse #456</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.schedule {
  display: grid;
  grid-template-columns: 560px minmax(0, 1fr);
  align-items: center;
  gap: 96px;
}

.clock {
  color: var(--deck-factory);
  font-size: 176px;
  letter-spacing: -0.04em;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  padding-top: 32px;
  border-top: 1px solid var(--ui-border);
}

.stats dd {
  margin-top: 8px;
}
</style>
