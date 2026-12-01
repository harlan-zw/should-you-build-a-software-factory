<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'It\'s complicated',
  chapter: 'How',
  loop: 'factory',
  notes: `4:05 → 4:35

The room console QR stays in the corner. Let the diagram sit for a beat. Do not walk the boxes.

Say
That was the simple view. This is the actual factory today. It's complicated, and every box broke at least once. But who cares about the architecture? You don't need any of this to start. [your line]

If asked
Left to right: GitHub and webhooks come in through a poller into a SQLite journal. Triage, approval, and Routines feed a scheduler. Agent selection picks Codex, OpenCode, or Antigravity by capacity. Review, Repair, and Issue work run in their own worktrees. Every write passes one publication gate at the commit the agent saw. Auto merge needs a label, a READY Review, and enough confidence. Routines read Sentry, Cloudflare, npm, and NuxtSEO, and file what they find as issues the factory reads on its next poll.

Sources
deck/public/factory/factory.architecture.json and EVIDENCE.md E30.`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    It's complicated.
  </DeckHeading>
  <DeckFrame
    src="/factory/index.html?theme=dark&present=1&embed=1"
    label="Harlan GitHub Agent software factory architecture"
    :size="[1696, 1025]"
    :scale="0.7"
    class="factory-frame deck-rise"
  />
</template>

<style scoped>
.factory-frame {
  margin-inline: auto;
}
</style>
