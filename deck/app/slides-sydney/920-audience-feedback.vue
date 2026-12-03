<script setup lang="ts">
import { computed } from 'vue'
import { defineSlide, useRuntimeConfig } from '#imports'

const config = useRuntimeConfig()
const feedbackUrl = computed(() => {
  const url = config.public.feedbackUrl
  return /^https?:\/\//i.test(url) && URL.canParse(url) ? new URL(url) : null
})
const qrSrc = '/qr.svg'

const steps = [
  { title: 'Scan the code', detail: 'Or type the address below it' },
  { title: 'Suggest one small change', detail: 'It becomes a public GitHub issue' },
  { title: 'Keep your issue number', detail: 'We check where it got to at the end' },
]

defineSlide({
  title: 'Shall we try it?',
  chapter: 'Spare',
  notes: `Spare. Cut from the main run on 1 December 2026. Kept for its visual.

Point to the form. Say the URL and leave time for people to scan. The QR stays up through the issue counts.

Say
Pick one small fix at ai hyphen engineer dot harlan z w dot com. It creates a public GitHub issue, so leave out personal details. Keep the number. We'll check how far it got at the end.

At the QR
Try a heading colour or a clearer link. Allow the factory the rest of the talk to pick it up.

If asked
If the site is unavailable, show the form and use the recorded example at the end.

Source
https://ai-engineer.harlanzw.com/`,
})
</script>

<template>
  <DeckHeading size="md">
    Shall we try it?
  </DeckHeading>
  <div v-if="feedbackUrl" class="try">
    <div class="grid justify-items-start gap-8 deck-rise">
      <a :href="feedbackUrl.href" target="_blank" rel="noopener noreferrer" class="qr" :aria-label="`Open ${feedbackUrl.hostname}`">
        <img :src="qrSrc" :alt="`QR code for ${feedbackUrl.href}`" width="400" height="400">
      </a>
      <a :href="feedbackUrl.href" target="_blank" rel="noopener noreferrer" class="deck-link font-mono text-[36px]">{{ feedbackUrl.hostname }}</a>
    </div>
    <ol class="grid gap-10">
      <li v-for="(step, index) in steps" :key="step.title" class="step deck-rise" :style="{ '--i': index + 1 }">
        <b aria-hidden="true">{{ index + 1 }}</b>
        <span>
          <strong>{{ step.title }}</strong>
          <span class="deck-label block">{{ step.detail }}</span>
        </span>
      </li>
    </ol>
    <DeckShot
      src="/sources/sydney/feedback-form.png"
      alt="The Sydney demo's suggestion form, with a page section and a change to suggest"
      :width="438"
      :height="539"
      :url="feedbackUrl.hostname"
      class="deck-rise w-[460px]"
      :style="{ '--i': 4 }"
    />
  </div>
  <p v-else class="text-muted">
    Live submissions are unavailable.
  </p>
</template>

<style scoped>
.try {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 80px;
}

.qr {
  display: block;
  padding: 28px;
  border-radius: var(--deck-radius);
  /* A QR code needs a white quiet zone on any theme. */
  background: white;
  box-shadow: 0 0 0 10px color-mix(in oklab, var(--deck-human) 30%, transparent);
}

.qr img {
  display: block;
  width: 400px;
  height: 400px;
  filter: invert(1);
}

.step {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}

.step b {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: color-mix(in oklab, var(--deck-human) 16%, transparent);
  box-shadow: inset 0 0 0 2px var(--deck-human);
  color: var(--deck-human);
  font-family: var(--font-mono);
  font-size: 30px;
}

.step strong {
  display: block;
  color: var(--ui-text-highlighted);
  font-size: 42px;
  line-height: 1.2;
}
</style>
