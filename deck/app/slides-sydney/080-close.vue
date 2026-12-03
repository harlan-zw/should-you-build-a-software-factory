<script setup lang="ts">
import { defineSlide } from '#imports'
import snapshot from '../../../data/factory/agent-2026-11-24.json'

const factoryRepo = 'https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent'
const opened = snapshot.days.map(day => day.opened)

defineSlide({
  title: 'Pick one job. Make its return checkable.',
  layout: 'hero',
  notes: `17:45 → 18:30

Face the audience. Pause with the resources on screen so people can photograph them.

Say
Pick one job you already do. Run it with one agent and make its return checkable. That's where I'd start. A daily job that reads Sentry and failing CI is a good first one. And if you add Review, only let findings above a line block. The QR takes you to the factory source.

If asked
The ridges are the pull requests the factory opened each day, 15 August to 23 November.`,
})
</script>

<template>
  <UiRangeTerrain class="absolute inset-0 opacity-70" :series="opened" sun="dawn" :ridges="4" :columns="96" :height="420" :animate="false" fill />
  <div class="close">
    <div class="grid gap-12">
      <DeckHeading>
        Pick one job.<br><em>Make its return checkable.</em>
      </DeckHeading>
      <ul class="starter deck-rise" :style="{ '--i': 1 }">
        <li><b>Start:</b> a daily job that reads Sentry and failing CI, and opens one PR</li>
        <li><b>Rule:</b> only Review findings above 80 block. The rest fold.</li>
      </ul>
      <div class="flex items-center gap-8 deck-rise" :style="{ '--i': 1 }">
        <img src="/harlan.png" alt="" class="size-28 rounded-full">
        <div>
          <p class="text-[48px] font-semibold leading-tight text-highlighted">
            Harlan Wilton
          </p>
          <p class="deck-label">
            Open-source developer · Nuxt core team
          </p>
        </div>
      </div>
      <ul class="flex flex-wrap gap-4 deck-rise" :style="{ '--i': 2 }">
        <li><a href="https://harlanzw.com/" target="_blank" rel="noopener noreferrer" class="deck-pill text-[26px] text-[var(--deck-factory)]">harlanzw.com</a></li>
        <li><a href="https://bsky.app/profile/harlanzw.com" target="_blank" rel="noopener noreferrer" class="deck-pill text-[26px]">Bluesky · @harlanzw.com</a></li>
        <li><a href="https://x.com/harlan_zw" target="_blank" rel="noopener noreferrer" class="deck-pill text-[26px]">X · @harlan_zw</a></li>
      </ul>
    </div>
    <a :href="factoryRepo" target="_blank" rel="noopener noreferrer" class="source deck-panel deck-rise" :style="{ '--i': 3 }">
      <img src="/sources/sydney/factory-repo-qr.svg" alt="QR code for the Harlan GitHub Agent source on GitHub" class="size-[360px] rounded-xl bg-[white]">
      <span class="text-[32px] font-semibold text-highlighted">Harlan GitHub Agent source</span>
      <span class="deck-source">github.com/harlan-zw/harlan-agent-kit</span>
    </a>
  </div>
</template>

<style scoped>
.close {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 80px;
  margin-bottom: 180px;
}

.starter {
  display: grid;
  gap: 12px;
  font-size: 32px;
}

.starter b {
  color: var(--deck-factory);
}

.source {
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 32px 32px 28px;
  text-decoration: none;
}
</style>
