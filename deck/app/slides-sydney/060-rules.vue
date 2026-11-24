<script setup lang="ts">
import { defineSlide } from '#imports'
import routines from '../../../data/trees/today/.github/routines.yml?raw'

const schedule = routines.split('\n').slice(9).join('\n')

defineSlide({
  title: 'What the factory does on a schedule',
  chapter: 'What broke and what I changed',
  notes: `8:00 → 8:45

Point at propose. Then point to the real issue filed by CI review.

Say
The daily check-in runs at eight forty Sydney time. Propose means a finding can become work in GitHub. A Sentry check can bring a production error back to the queue. CI review filed this Unlighthouse issue. Here’s what happened.


If asked
I wanted this to fit GitHub, run on hardware I own, and use subscriptions I already pay for. I also wanted to be able to change models.
The repository config calls each recurring check a Routine. Report mode records findings. The controller supports Codex and OpenCode. Leaving it for months is a design goal.

Sources
Saved daily check-in configuration and the scheduler in Harlan GitHub Agent.
https://github.com/harlan-zw/harlan-agent-kit/blob/main/.github/routines.yml
https://github.com/harlan-zw/unlighthouse/issues/456`,
})
</script>

<template>
  <DeckHeading size="md">
    What the factory does on a schedule
  </DeckHeading>
  <div class="grid grid-cols-[.9fr_1.3fr] items-center gap-16">
    <div class="text-center">
      <p class="font-mono text-[150px] leading-none font-semibold text-primary">
        08:40
      </p>
      <p class="mt-5 text-[37px] font-semibold text-highlighted">
        Daily check-in
      </p>
      <p class="text-[25px] text-toned">
        Saved schedule · Sydney time
      </p>
      <p class="mt-8 border-t border-default pt-5 text-[29px] text-toned">
        CI review · Dependency updates
      </p>
    </div>
    <div>
      <p class="mb-4 font-mono text-[27px] text-toned">
        .github/routines.yml
      </p>
      <DeckSnippet :code="schedule" lang="yaml" path=".github/routines.yml" :start-line="10" :focus="[14, 16]" caption="Saved schedule for a daily check-in in propose mode" />
      <p class="mt-6 text-[27px] text-toned">
        CI review filed
        <a href="https://github.com/harlan-zw/unlighthouse/issues/456" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-8">Unlighthouse #456</a>
      </p>
    </div>
  </div>
</template>
