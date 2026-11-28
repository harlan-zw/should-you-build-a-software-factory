<script setup lang="ts">
import { defineSlide } from '#imports'

const runnerMemory = [
  { label: 'Configured container limits', gib: 164, color: 'bg-error/75' },
  { label: 'Installed RAM', gib: 60, color: 'bg-primary/75' },
]
const workflow = '      max-parallel: 1\n      matrix:'

defineSlide({
  title: 'The runner ran out of memory',
  chapter: 'Issues I ran into',
  loop: 'factory',
  notes: `11:30 → 12:15

Point to configured limits and installed RAM. Then read max-parallel.

Say
The earlier runner had sixty gibibytes of RAM. Container ceilings added up to a hundred and sixty-four. Two heavy builds peaked together and the host ran out of memory.

Now I run one heavy build at a time. The runner also checks available memory before it accepts more work.

If asked
The recorded Nuxt SEO deploy peak was 10.7 GiB. The chart shows configured limits and installed RAM.

Source
EVIDENCE.md E14. Nuxt SEO #753, lines 117–118.`,
})
</script>

<template>
  <DeckHeading size="md">
    The runner ran out of memory
  </DeckHeading>
  <div class="grid grid-cols-[1.45fr_1fr] items-center gap-20">
    <figure class="m-0">
      <figcaption class="mb-6 text-[35px] font-semibold">
        Memory on the earlier CI runner
      </figcaption>
      <ul class="space-y-8">
        <li v-for="row in runnerMemory" :key="row.label">
          <div class="mb-2 flex items-baseline justify-between gap-8 text-[31px]">
            <span>{{ row.label }}</span><strong class="font-mono">{{ row.gib }} GiB</strong>
          </div>
          <div class="h-9 overflow-hidden bg-elevated" aria-hidden="true">
            <div class="h-full" :class="row.color" :style="{ width: `${row.gib / 164 * 100}%` }" />
          </div>
        </li>
      </ul>
    </figure>
    <div>
      <p class="mb-5 text-[35px] font-semibold">
        One heavy build at a time
      </p>
      <DeckSnippet :code="workflow" lang="yaml" path=".github/workflows/nuxt-dx-budget.yml" :start-line="117" :focus="[117]" />
      <p class="mt-4 text-[26px] text-toned">
        Nuxt SEO PR #753
      </p>
    </div>
  </div>
</template>
