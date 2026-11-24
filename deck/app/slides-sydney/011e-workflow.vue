<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'My GitHub workflow',
  chapter: 'What broke and what I changed',
  notes: `4:15 → 4:50

Point to the maintainer decisions on either side of the agent.

Say
I start with the issues. I decide which ones to take on. The factory takes a ready issue, makes a PR, and checks the change. Then I’m back in GitHub deciding what merges. Here’s what I want to see when I open that PR.`,
})
</script>

<template>
  <DeckHeading size="md">
    My GitHub workflow
  </DeckHeading>
  <ol class="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-12 text-center">
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-lucide-circle-dot" class="size-24 text-primary" aria-hidden="true" />
      <strong class="text-[40px]">Issues</strong>
      <span class="text-[30px] text-toned">I choose what to take on</span>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-12 text-toned" />
    </li>
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-lucide-git-pull-request" class="size-24 text-highlighted" aria-hidden="true" />
      <strong class="text-[40px]">Pull requests</strong>
      <span class="text-[30px] text-toned">The factory prepares the change</span>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-12 text-toned" />
    </li>
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-lucide-git-merge" class="size-24 text-primary" aria-hidden="true" />
      <strong class="text-[40px]">Merge decision</strong>
      <span class="text-[30px] text-toned">I decide what ships</span>
    </li>
  </ol>
</template>
