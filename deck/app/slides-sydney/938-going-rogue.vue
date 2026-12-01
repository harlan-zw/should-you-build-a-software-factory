<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'When an agent goes rogue',
  chapter: 'Spare',
  loop: 'factory',
  notes: `Spare. Cut from the main run on 1 December 2026 after the story interview. Kept for its visual.

Point back to the CI-filed issue, then to “No PR published.”

Say
This Unlighthouse issue came from a scheduled CI review. The worker returned with Git HEAD different from the starting commit.

The controller checked it before staging the patch and stopped the publication. Issue text is untrusted. The worker edits its checkout. The controller holds the GitHub publication credentials.

That's one stop. Failed attempts need a limit of their own.

Sources
Unlighthouse #456. Service Incident, 22 October 2026. createIssueWorktreeManager. EVIDENCE.md E23.`,
})
</script>

<template>
  <DeckHeading size="md">
    When an agent goes rogue
  </DeckHeading>
  <div class="incident">
    <DeckShot
      src="/sources/sydney/unlighthouse-issue-456.png"
      alt="CI review opened Unlighthouse issue 456 to fix tests that read source files."
      :width="1872"
      :height="982"
      url="github.com/harlan-zw/unlighthouse/issues/456"
      class="deck-rise"
    />
    <DeckFlowLink class="deck-fade" :style="{ '--i': 1 }" />
    <div class="journal deck-rise" :style="{ '--i': 2 }">
      <figure class="deck-quote">
        <blockquote>
          “The agent changed HEAD. Agents must not commit or rewrite history.”
        </blockquote>
        <figcaption class="deck-eyebrow">
          Service journal · 22 Oct 2026
        </figcaption>
      </figure>
      <div class="outcome">
        <span class="stop">
          <span class="stop-cell" aria-hidden="true" />
          Action Required
        </span>
        <span class="deck-label">No PR published</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.incident {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) auto minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-4);
}

.journal {
  display: grid;
  gap: var(--deck-s-6);
  padding-left: var(--deck-s-4);
}

.outcome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--deck-s-4);
  padding-top: var(--deck-s-5);
  border-top: 1px solid var(--ui-border);
}

/* A failed check: the chip shape with one flat red cell. Red, because the controller
   stopped it; no person has decided anything yet. */
.stop {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  padding: 6px var(--deck-s-3) 6px 6px;
  border: 1px solid var(--deck-fail);
  border-radius: var(--deck-radius-chip);
  color: var(--deck-fail);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  line-height: 1.2;
  white-space: nowrap;
}

.stop-cell {
  display: block;
  width: 1.1em;
  height: 1.1em;
  background: var(--deck-fail);
}
</style>
