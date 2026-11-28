<script setup lang="ts">
import { computed } from 'vue'
import { defineSlide, useRuntimeConfig } from '#imports'

const config = useRuntimeConfig()
const feedbackUrl = computed(() => {
  const url = config.public.feedbackUrl
  return /^https?:\/\//i.test(url) && URL.canParse(url) ? new URL(url) : null
})
const qrSrc = '/qr.svg'

defineSlide({
  title: 'Shall we try it?',
  chapter: 'Audience feedback',
  notes: `0:45 → 1:25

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
  <div v-if="feedbackUrl" class="grid grid-cols-2 items-center gap-16">
    <div class="grid justify-items-center gap-5">
      <div class="w-fit rounded-xl bg-white p-10">
        <img :src="qrSrc" :alt="`QR code for ${feedbackUrl.href}`" class="size-[410px] invert">
      </div>
      <a :href="feedbackUrl.href" target="_blank" rel="noopener noreferrer" class="font-mono text-[34px] text-primary underline underline-offset-8">{{ feedbackUrl.hostname }}</a>
      <p class="text-[31px] text-toned">
        Keep your issue number.
      </p>
    </div>
    <img src="/sources/sydney/feedback-form.png" alt="The Sydney demo's suggestion form, with a page section and a change to suggest" width="438" height="539" class="mx-auto h-[610px] w-auto rounded-xl">
  </div>
  <p v-else class="text-muted">
    Live submissions are unavailable.
  </p>
</template>
