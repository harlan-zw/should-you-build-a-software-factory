<script setup lang="ts">
import type { Owner } from '~/utils/owner'
import { defineSlide } from '#imports'

/** The night of 20 August 2026. My two decisions are amber; Hugo's message has no owner. */
const night: { time: string, title: string, detail: string, owner: Owner, mono?: boolean }[] = [
  { time: '20:58', title: 'allowed_owners: nuxt', detail: 'The whole org, on my own token', owner: 'human', mono: true },
  { time: '22:51', title: 'Hugo', detail: 'Nuxt team, on Discord', owner: 'neutral' },
  { time: 'Then', title: 'Rate limits', detail: 'Added after his message', owner: 'human' },
]

/** The factory's work between the two times, drawn as cells rising in density. */
const burst = [1, 2, 3, 4, 4, 4, 3]

defineSlide({
  title: 'Is this normal?',
  chapter: 'Learnings',
  notes: `12:40 → 13:30

Proof for learning two. Let the message land first. Then walk down the night on the right.

Say
I turned it on on 15 August. Five days in, at two minutes to nine that night, I added the whole nuxt org to allowed_owners. I wanted the factory working on nuxt/scripts with my own token, because the org can't install the App.

At ten fifty-one, Hugo from the Nuxt team messaged me. "Hey Harlan! I just wanted to know if this is normal? If everything is under control." With this screenshot: dozens of nuxt.com PRs, touched within minutes. Other people's PRs. The factory had started reviewing and triaging them, on my token.

Then I added rate limits. That was the loudest problem. The next one was quieter.

If asked
The time comes from the config backup at 20:58 and the Discord message at 22:51, 20 August 2026. Other contributors' avatars are blurred.

Sources
Speaker's records: config backup and Discord message, 20 August 2026. EVIDENCE.md E27.`,
})
</script>

<template>
  <div class="rogue">
    <DeckShot
      class="deck-rise"
      src="/sources/sydney/rogue-message-2026-08-20.png"
      alt="Discord message from Hugo, Nuxt team, 20 August 2026 at 10:51 PM: Hey Harlan! I just wanted to know if this is normal? If everything is under control. Attached: a GitHub notifications list of nuxt/nuxt.com PRs, all updated 6 to 9 minutes ago. Other contributors' avatars are blurred."
      :width="1256"
      :height="830"
    />
    <ol class="night" aria-label="20 August 2026">
      <li class="deck-label date deck-fade">
        20 Aug 2026
      </li>
      <li class="moment deck-rise" :data-owner="night[0]!.owner" :style="{ '--i': 1 }">
        <DeckChip :owner="night[0]!.owner" mono>
          {{ night[0]!.time }}
        </DeckChip>
        <strong :class="{ mono: night[0]!.mono }">{{ night[0]!.title }}</strong>
        <span class="deck-label">{{ night[0]!.detail }}</span>
      </li>
      <li class="burst" aria-label="The factory works across the org" data-owner="factory">
        <span v-for="(d, index) in burst" :key="index" class="cell deck-tex deck-rise" :data-d="d < 4 ? d : undefined" :style="{ '--i': index * 0.2 + 2 }" />
      </li>
      <li v-for="(moment, index) in night.slice(1)" :key="moment.time" class="moment deck-rise" :data-owner="moment.owner" :style="{ '--i': index + 4 }">
        <DeckChip :owner="moment.owner" mono>
          {{ moment.time }}
        </DeckChip>
        <strong>{{ moment.title }}</strong>
        <span class="deck-label">{{ moment.detail }}</span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.rogue {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 440px;
  align-items: center;
  gap: var(--deck-s-7);
  height: 100%;
}

.rogue :deep(.shot) {
  max-height: 100%;
}

.night {
  display: grid;
  gap: var(--deck-s-4);
}

.date {
  margin-bottom: var(--deck-s-2);
}

.moment {
  display: grid;
  justify-items: start;
  gap: var(--deck-s-1);
  padding-left: var(--deck-s-4);
  border-left: 2px solid var(--tone);
}

.moment strong {
  margin-top: var(--deck-s-1);
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-lead);
  font-weight: var(--wght-title);
  line-height: 1.1;
}

.moment[data-owner='human'] strong {
  color: var(--tone);
}

.moment strong.mono {
  font-family: var(--font-mono);
  font-size: var(--deck-fs-body);
  font-weight: 500;
}

/* The factory between my two decisions: one column of cells, getting denser. */
.burst {
  display: grid;
  grid-auto-flow: column;
  justify-content: start;
  gap: var(--deck-s-1);
  padding-left: var(--deck-s-4);
}

.burst .cell {
  display: block;
  width: 36px;
  height: 36px;
}
</style>
