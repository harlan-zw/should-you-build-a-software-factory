<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'The actual factory',
  chapter: 'How',
  loop: 'factory',
  notes: `3:55 → 4:40

The room console QR stays in the corner. Point left to right: Routines, GitHub read, the service on Hogwild, GitHub write. Finish on Auto merge.

Say
That was the simple view. This is the actual factory. On the left, Routines read npm, Sentry and Cloudflare on a schedule, and one Routine reviews the factory's own runs. GitHub comes in through a poller and lands in a SQLite journal. A scheduler leases one task to each agent, in its own worktree. Every write goes through one publication gate, pinned to the commit the agent saw. Auto merge hands only a labelled, READY pull request to GitHub. Everything else waits for me.

If asked
Up to four agents run at once on Codex or OpenCode, and one on Antigravity. Repair gets three rounds per contributor commit. A webhook only asks for an earlier poll. Protected paths, such as agent instructions and .github, never auto-merge. The live page can be clicked: the arrow keys still change slides.

Sources
deck/public/factory/factory.architecture.json and EVIDENCE.md E30.`,
})
</script>

<template>
  <RoomQr corner class="deck-fade" />
  <DeckHeading size="md">
    The actual factory
  </DeckHeading>
  <DeckFrame
    src="/factory/index.html?theme=dark&present=1&embed=1"
    label="Harlan GitHub Agent software factory architecture"
    class="factory-frame deck-rise"
  />
</template>

<style scoped>
.factory-frame {
  height: 596px;
}
</style>
