<script setup lang="ts">
import { defineSlide } from '#imports'

/** Regions of the 1766x447 capture, in percent, with what each one tells me. */
const marks = [
  { n: 1, box: { left: 7.8, top: 26.5, width: 17.4, height: 13 }, title: 'Status first', detail: 'Ready, with a score' },
  { n: 2, box: { left: 7.8, top: 44, width: 24.5, height: 13 }, title: 'The exact commit', detail: 'New commits get a fresh Review' },
  { n: 3, box: { left: 7.8, top: 61, width: 29, height: 13 }, title: 'What can wait', detail: 'Follow-ups stay folded' },
  { n: 4, box: { left: 7.8, top: 79, width: 79, height: 13 }, title: 'Who merges', detail: 'A person. Rerun or stop from a comment' },
]

defineSlide({
  title: 'What I see before I merge',
  chapter: 'What I bought',
  loop: 'review',
  notes: `5:20 → 6:30

Walk the four marks top to bottom. Finish on “a person merges”. The phones now ask: would you block this merge? The tally fills in the corner.

Say
Every PR gets one Review comment, and it opens with a status line. Ready, ninety-four out of a hundred. It names the commit it checked, so new commits get a fresh Review. Follow-ups that don’t block merge stay folded. And the last line says it plainly: a person merges. I can rerun or stop Review with a comment.

I still review most PRs. When I have more than I can read, I cap new work.

That folded follow-ups section is doing a lot of work. On your phone: would you block this one, or fold it?

If asked
A clean merge from the base branch keeps the earlier Review. When Review finds a blocking issue, a separate Repair agent fixes it and a fresh Review checks the repaired commit. Fixed findings show struck through. This comment format shipped on 24 November 2026, and the factory rewrote its open comments to match.

Sources
https://github.com/unjs/unhead/pull/1104, captured 24 November 2026.
Harlan Agent Kit #756 and #763.`,
})
</script>

<template>
  <DeckHeading size="md">
    What I see before I merge
  </DeckHeading>
  <div class="vote-corner deck-fade">
    <RoomVoteTally question="block" compact open="block" />
  </div>
  <div class="grid gap-10">
    <DeckShot
      src="/sources/sydney/unhead-1104-review.png"
      alt="Harlan Agent Kit Review comment on Unhead pull request 1104. It reads: Ready, 94 out of 100. No issues found in d424b95. 2 follow-ups, none block merge. Automated review, not Harlan's; a person merges."
      :width="1766"
      :height="447"
      url="github.com/unjs/unhead/pull/1104"
      class="deck-rise"
    >
      <span
        v-for="mark in marks"
        :key="mark.n"
        class="mark deck-fade"
        :style="{ 'left': `${mark.box.left}%`, 'top': `${mark.box.top}%`, 'width': `${mark.box.width}%`, 'height': `${mark.box.height}%`, '--i': mark.n }"
        aria-hidden="true"
      >
        <b>{{ mark.n }}</b>
      </span>
    </DeckShot>
    <ol class="grid grid-cols-4 gap-8">
      <li v-for="mark in marks" :key="mark.n" class="callout deck-rise" :style="{ '--i': mark.n + 1 }">
        <b aria-hidden="true">{{ mark.n }}</b>
        <span>
          <strong>{{ mark.title }}</strong>
          <span class="deck-label block">{{ mark.detail }}</span>
        </span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.vote-corner {
  position: absolute;
  top: -8px;
  right: 0;
  z-index: 10;
}

.mark {
  position: absolute;
  border: 3px solid var(--deck-human);
  border-radius: 10px;
  box-shadow: 0 0 0 6px color-mix(in oklab, var(--deck-human) 14%, transparent);
}

.mark b,
.callout b {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--deck-human);
  color: var(--ui-bg);
  font-family: var(--font-mono);
  font-size: 24px;
  line-height: 1;
}

.mark b {
  position: absolute;
  top: 50%;
  right: -22px;
  transform: translateY(-50%);
}

.callout {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
}

.callout strong {
  display: block;
  color: var(--ui-text-highlighted);
  font-size: 34px;
  line-height: 1.2;
}
</style>
