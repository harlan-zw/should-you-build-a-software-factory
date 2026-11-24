<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'Should you build one?',
  chapter: 'The decision',
  notes: `13:15 → 14:10

Give the verdict in three beats. Then return to the issue the audience sent.

Say
I'd start with a scheduled task in a tool I already use. Pick something I do often enough to know what a good result looks like.

I'd build a factory when I need that work to move through the same handoffs every week. Build around the workflow I already trust.

I'd also keep enough developer time or an agent slot free to fix the factory. The moment it breaks is when I need that capacity. Now let's see what happened to the issues you sent.`,
})
</script>

<template>
  <DeckHeading size="md">
    Should you build one?
  </DeckHeading>
  <ul class="mx-auto grid w-full max-w-[1480px] divide-y divide-default">
    <li class="flex items-center gap-8 py-7">
      <UIcon name="i-lucide-calendar-clock" class="size-16 shrink-0 text-primary" aria-hidden="true" />
      <p class="text-[44px] font-semibold">
        Start with a scheduled task.
      </p>
    </li>
    <li class="flex items-center gap-8 py-7">
      <UIcon name="i-lucide-workflow" class="size-16 shrink-0 text-primary" aria-hidden="true" />
      <p class="text-[44px] font-semibold">
        Build around a workflow you trust.
      </p>
    </li>
    <li class="flex items-center gap-8 py-7">
      <UIcon name="i-lucide-wrench" class="size-16 shrink-0 text-primary" aria-hidden="true" />
      <p class="text-[44px] font-semibold">
        Leave room to fix the factory.
      </p>
    </li>
  </ul>
</template>
