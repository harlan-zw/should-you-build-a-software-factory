<script setup lang="ts">
import { defineSlide } from '#imports'

defineSlide({
  title: 'When an agent goes rogue',
  chapter: 'Issues I ran into',
  loop: 'factory',
  notes: `8:50 → 9:45

Point back to the CI-filed issue, then to “No PR published.”

Say
Here's the Unlighthouse issue from CI review. The worker returned with Git HEAD different from the starting commit.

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
    <figure class="m-0 min-w-0">
      <img
        src="/sources/sydney/unlighthouse-issue-456.png"
        alt="CI review opened Unlighthouse issue 456 to fix tests that read source files."
        width="945"
        height="486"
        class="w-full rounded-xl border border-default"
      >
      <figcaption class="mt-4 text-[27px]">
        <a href="https://github.com/harlan-zw/unlighthouse/issues/456" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-8">Unlighthouse #456</a>
      </figcaption>
    </figure>
    <div class="min-w-0 rounded-xl border border-default bg-elevated p-10">
      <p class="mb-6 font-mono text-[23px] text-toned">
        Service journal · 22 Oct 2026
      </p>
      <blockquote class="text-[40px] font-semibold leading-tight text-highlighted">
        “The agent changed HEAD. Agents must not commit or rewrite history.”
      </blockquote>
      <p class="incident-outcome mt-8 border-t border-default pt-5 text-[29px]">
        <strong class="text-error">Action Required</strong>
        <span class="text-toned">No PR published</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.incident {
  display: grid;
  grid-template-columns: 1.15fr minmax(0, 1fr);
  align-items: center;
  gap: 56px;
}

.incident-outcome {
  display: flex;
  flex-wrap: wrap;
  column-gap: 20px;
}
</style>
