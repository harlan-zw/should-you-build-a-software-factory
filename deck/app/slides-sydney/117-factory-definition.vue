<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'From your issue to my merge decision',
  chapter: 'Audience feedback',
  loop: 'factory',
  notes: `14:10 → 15:10

Trace the four steps once. Advance to the live board after the workflow.

Say
Your suggestion starts in GitHub. The queue needs a triage decision first. If it’s ready, the factory gives the agent its own checkout. Review can send findings back for Repair. I decide what merges. Now let’s see which of those steps actually happened for an issue from this room.`,
})
</script>

<template>
  <DeckHeading size="md">
    From your issue to my merge decision
  </DeckHeading>
  <ol class="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-8 text-center" aria-label="An audience suggestion enters GitHub, gets triaged, and moves through an isolated checkout and Review before a human merge decision">
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-simple-icons-github" class="size-24 text-highlighted" aria-hidden="true" />
      <strong class="text-[36px]">Queue</strong>
      <span class="text-[28px] text-toned">Triage the GitHub issue</span>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-10 text-primary" />
    </li>
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-lucide-git-branch" class="size-24 text-highlighted" aria-hidden="true" />
      <strong class="text-[36px]">Code</strong>
      <span class="text-[28px] text-toned">Edit in a worktree</span>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-10 text-primary" />
    </li>
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-lucide-clipboard-check" class="size-24 text-highlighted" aria-hidden="true" />
      <strong class="text-[36px]">Review ↔ Repair</strong>
      <span class="text-[28px] text-toned">Check the repaired PR</span>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-10 text-primary" />
    </li>
    <li class="grid justify-items-center gap-5">
      <UIcon name="i-lucide-git-merge" class="size-24 text-primary" aria-hidden="true" />
      <strong class="text-[36px]">I decide</strong>
      <span class="text-[28px] text-toned">Merge or wait</span>
    </li>
  </ol>
</template>
