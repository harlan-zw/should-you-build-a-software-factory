<script setup lang="ts">
import { defineSlide } from '#imports'

const factoryRepo = 'https://github.com/harlan-zw/harlan-agent-kit/tree/main/packages/harlan-github-agent'

defineSlide({
  title: 'Pick one job. Make its result checkable.',
  notes: `16:10 → 16:55

Face the audience. Pause with the resources on screen so people can photograph them.

Say
Pick one job you already do. Run it with one agent and make its result checkable. That’s where I’d start. The QR takes you to the factory source.`,
})
</script>

<template>
  <DeckHeading size="md">
    Pick one job. Make its result checkable.
  </DeckHeading>
  <div class="mx-auto grid w-full max-w-[1460px] grid-cols-[1fr_auto] items-center gap-20">
    <div class="grid gap-7">
      <div class="flex items-center gap-8">
        <img src="/harlan.png" alt="" class="size-28 rounded-full">
        <div>
          <p class="text-[53px] font-semibold text-highlighted">
            Harlan Wilton
          </p>
          <p class="text-[36px] text-toned">
            Open-source developer · Nuxt core team
          </p>
        </div>
      </div>
      <div class="grid gap-3 text-[33px]">
        <a href="https://harlanzw.com/" target="_blank" rel="noopener noreferrer" class="w-fit text-primary">harlanzw.com</a>
        <a href="https://bsky.app/profile/harlanzw.com" target="_blank" rel="noopener noreferrer" class="w-fit">Bluesky · @harlanzw.com</a>
        <a href="https://x.com/harlan_zw" target="_blank" rel="noopener noreferrer" class="w-fit">X · @harlan_zw</a>
      </div>
    </div>
    <a :href="factoryRepo" target="_blank" rel="noopener noreferrer" class="grid justify-items-center gap-5">
      <img src="/sources/sydney/factory-repo-qr.svg" alt="QR code for the Harlan GitHub Agent source on GitHub" class="size-[420px] rounded-xl bg-white">
      <span class="text-[36px] font-semibold text-highlighted">Harlan GitHub Agent source</span>
    </a>
  </div>
</template>
