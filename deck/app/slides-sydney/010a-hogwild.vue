<script setup lang="ts">
import { defineSlide } from '#imports'

const agentTools = [
  { name: 'Codex', logo: 'codex.svg' },
  { name: 'Claude Code', logo: 'claude.svg' },
  { name: 'GLM', logo: 'zai.svg', invert: true },
]

defineSlide({
  title: 'I built a factory to move issues and PRs',
  chapter: 'Why I built it',
  loop: 'factory',
  notes: `0:20 → 0:45

Point left to right · GitHub issue → Hogwild → checked PR.

Say
GitHub queues the work. Hogwild runs the factory and CI. Codex, Claude Code, and GLM handle the work. I decide what ships.

Sources
EVIDENCE.md E14–E16`,
})
</script>

<template>
  <DeckHeading size="md">
    I built a factory to move issues and PRs
  </DeckHeading>
  <ol class="grid grid-cols-[1fr_auto_1.5fr_auto_1fr] items-center gap-12 text-center" aria-label="GitHub issues go to Hogwild. Checked PRs come back.">
    <li class="grid justify-items-center gap-6">
      <UIcon name="i-simple-icons-github" class="size-28 text-highlighted" />
      <strong class="text-[40px]">Issues and scheduled work</strong>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-14 text-primary" />
    </li>
    <li>
      <figure class="m-0">
        <img src="/sources/hogwild-hardware/minisforum-ms02-ultra-cutout.png" alt="Minisforum MS-02 Ultra" class="mx-auto h-[350px] object-contain">
        <figcaption class="mt-5 text-[32px]">
          <strong class="text-[40px]">Hogwild</strong><br>
          <span class="text-toned">Minisforum MS-02 Ultra</span>
        </figcaption>
      </figure>
      <ul class="mt-8 flex items-center justify-center gap-7" aria-label="Agent tools and models">
        <li v-for="tool in agentTools" :key="tool.name" class="flex shrink-0 items-center gap-3 text-[24px] text-toned">
          <img :src="`/sources/sydney/${tool.logo}`" alt="" width="42" height="42" :class="{ invert: tool.invert }">
          {{ tool.name }}
        </li>
      </ul>
    </li>
    <li aria-hidden="true">
      <UIcon name="i-lucide-arrow-right" class="size-14 text-primary" />
    </li>
    <li class="grid justify-items-center gap-6">
      <UIcon name="i-lucide-git-pull-request" class="size-28 text-highlighted" />
      <strong class="text-[40px]">Checked PRs</strong>
    </li>
  </ol>
</template>
