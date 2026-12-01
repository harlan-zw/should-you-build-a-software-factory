<script setup lang="ts">
import type { DeckStep } from '~/components/DeckSteps.vue'
import { defineSlide } from '#imports'

/** Regions of the 1766x447 capture, in percent, with what each one tells me. */
const marks = [
  { n: 1, box: { left: 7.8, top: 26.5, width: 17.4, height: 13 }, title: 'Status first', detail: 'Ready, with a score' },
  { n: 2, box: { left: 7.8, top: 44, width: 24.5, height: 13 }, title: 'The exact commit', detail: 'New commits get a fresh Review' },
  { n: 3, box: { left: 7.8, top: 61, width: 29, height: 13 }, title: 'What can wait', detail: 'Follow-ups stay folded' },
  { n: 4, box: { left: 7.8, top: 79, width: 79, height: 13 }, title: 'Who merges', detail: 'A person. Rerun or stop from a comment' },
]

/** The callouts under the capture. The last one names who merges: a person. */
const steps: DeckStep[] = marks.map(mark => ({ n: mark.n, title: mark.title, detail: mark.detail, owner: mark.n === 4 ? 'human' : 'neutral' }))

defineSlide({
  title: 'What I see before I merge',
  chapter: 'How',
  loop: 'review',
  notes: `6:15 → 7:10

Walk the four marks top to bottom. Finish on “a person merges”. The phones now ask: would you block this merge? The tally fills in the corner. Note the split: it pays off on learning three.

Say
This is the review I used to type for. Every PR gets one Review comment, and it opens with a status line. Ready, ninety-four out of a hundred. It names the commit it checked, so new commits get a fresh Review. Follow-ups that don’t block merge stay folded. And the last line says it plainly: a person merges. I can rerun or stop Review with a comment.

I still review most PRs. When I have more than I can read, I cap new work.

That folded follow-ups section is doing a lot of work. On your phone: would you block this one, or fold it? Hold that answer. I'll come back to it.

If asked
A clean merge from the base branch keeps the earlier Review. When Review finds a blocking issue, a separate Repair agent fixes it and a fresh Review checks the repaired commit. Fixed findings show struck through. This comment format shipped on 24 November 2026, and the factory rewrote its open comments to match. The factory merges auto-merge-labelled, low-judgement PRs itself: 44 public PRs. A person merges everything else.

Sources
https://github.com/unjs/unhead/pull/1104, captured 24 November 2026.
Harlan Agent Kit #756 and #763.`,
})
</script>

<template>
  <DeckHeading size="md">
    What I see before I merge
  </DeckHeading>
  <div class="deck-corner deck-fade">
    <RoomVoteTally question="block" compact open="block" />
  </div>
  <div class="shot-block grid gap-[var(--deck-s-6)]">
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
    <DeckSteps :steps direction="row" />
  </div>
</template>

<style scoped>
/* The vote chip sits in the corner above the capture, so the capture starts below it. */
.shot-block {
  margin-top: var(--deck-s-8);
}

/* Marks on the capture match the numbered cells below: square, ink, no glow. */
.mark {
  position: absolute;
  border: 3px solid var(--ui-text-highlighted);
}

.mark b {
  position: absolute;
  top: 50%;
  right: -20px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  background: var(--ui-text-highlighted);
  color: var(--ui-bg);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 500;
  line-height: 1;
  transform: translateY(-50%);
}
</style>
