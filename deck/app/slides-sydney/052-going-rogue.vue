<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'When an agent goes rogue',
  chapter: 'What it cost',
  loop: 'factory',
  notes: `9:20 → 10:15

Point back to the CI-filed issue, then to “No PR published.”

Say
This Unlighthouse issue came from a scheduled CI review. The worker returned with Git HEAD different from the starting commit.

The controller checked it before staging the patch and stopped the publication. Issue text is untrusted. The worker edits its checkout. The controller holds the GitHub publication credentials.

That's one stop. Failed attempts need a limit of their own.

Sources
Unlighthouse #456. Service Incident, 22 October 2026. createIssueWorktreeManager.`,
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
    <div class="journal deck-panel deck-rise" :style="{ '--i': 2 }">
      <p class="deck-source">
        Service journal · 22 Oct 2026
      </p>
      <blockquote class="quote">
        “The agent changed HEAD. Agents must not commit or rewrite history.”
      </blockquote>
      <div class="outcome">
        <span class="stop">
          <UIcon name="i-lucide-octagon-x" class="size-8" aria-hidden="true" />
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
  gap: 24px;
}

.journal {
  display: grid;
  gap: 32px;
  padding: 48px;
  border-color: color-mix(in oklab, var(--deck-fail) 45%, var(--ui-border));
}

.quote {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 46px;
  font-weight: 650;
  line-height: 1.15;
}

.outcome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding-top: 28px;
  border-top: 1px solid var(--ui-border);
}

.stop {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 8px 20px;
  border-radius: 999px;
  background: color-mix(in oklab, var(--deck-fail) 16%, transparent);
  color: var(--deck-fail);
  font-size: 30px;
  font-weight: 650;
}
</style>
