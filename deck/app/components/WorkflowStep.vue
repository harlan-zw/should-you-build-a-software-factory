<script setup lang="ts">
import { computed } from 'vue'

/**
 * Where a slide sits in the factory's pipeline: Triage → (CI → Review → Repair ↺) → Ship & verify.
 * Matches the PR loop band on the architecture slide, with this slide's step lit.
 */
export type WorkflowStepName = 'Triage' | 'CI' | 'Review' | 'Repair' | 'Ship'

const { step } = defineProps<{ step: WorkflowStepName }>()

const loopSteps: { label: WorkflowStepName, icon: string }[] = [
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Repair', icon: 'i-lucide-wrench' },
]

const inLoop = computed(() => step === 'CI' || step === 'Review' || step === 'Repair')
</script>

<template>
  <nav class="workflow deck-corner deck-fade" :aria-label="`Step: ${step}`">
    <span class="item" :data-on="step === 'Triage' || undefined" :aria-current="step === 'Triage' ? 'step' : undefined">
      <UIcon name="i-lucide-list-filter" class="icon" aria-hidden="true" />
      Triage
    </span>

    <span class="arrow" aria-hidden="true">
      <UIcon name="i-lucide-chevron-right" />
    </span>

    <span class="pr-loop" :data-active="inLoop || undefined" aria-label="PR loop: CI, Review, Repair">
      <span class="loop-row">
        <template v-for="(item, index) in loopSteps" :key="item.label">
          <span v-if="index" class="arrow" aria-hidden="true">
            <UIcon name="i-lucide-chevron-right" />
          </span>
          <span class="item" :data-on="item.label === step || undefined" :aria-current="item.label === step ? 'step' : undefined">
            <UIcon :name="item.icon" class="icon" aria-hidden="true" />
            {{ item.label }}
          </span>
        </template>
      </span>
      <svg class="loop-back" viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 218 2 L 218 10 Q 218 13 212 13 L 24 13 Q 18 13 18 10 L 18 4" class="loop-path" />
        <polygon points="14,7 18,1 22,7" class="loop-tip" />
      </svg>
    </span>

    <span class="arrow" aria-hidden="true">
      <UIcon name="i-lucide-chevron-right" />
    </span>

    <span class="item" :data-on="step === 'Ship' || undefined" :aria-current="step === 'Ship' ? 'step' : undefined">
      <UIcon name="i-lucide-rocket" class="icon" aria-hidden="true" />
      Ship &amp; verify
    </span>
  </nav>
</template>

<style scoped>
.workflow {
  display: flex;
  align-items: center;
  gap: 8px;
}

.item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 620;
  line-height: 1;
  white-space: nowrap;
}

.icon {
  width: 21px;
  height: 21px;
}

.item[data-on] {
  color: var(--ui-text-highlighted);
}

.item[data-on] .icon {
  color: var(--deck-factory);
}

.arrow {
  display: inline-flex;
  color: var(--ui-text-dimmed);
  font-size: 18px;
}

.pr-loop {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: stretch;
  padding: 7px 14px 5px;
  border: 1px dashed var(--ui-border-accented);
  border-radius: 12px;
  background: color-mix(in oklab, var(--ui-bg-elevated) 45%, transparent);
}

.pr-loop[data-active] {
  border-color: color-mix(in oklab, var(--deck-factory) 60%, var(--ui-border-accented));
  background: color-mix(in oklab, var(--deck-factory) 8%, transparent);
}

.loop-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.loop-back {
  width: 100%;
  height: 14px;
  margin-top: 2px;
  overflow: visible;
}

.loop-path {
  fill: none;
  stroke: var(--ui-border-accented);
  stroke-width: 1.5;
  stroke-linecap: round;
}

.loop-tip {
  fill: var(--ui-border-accented);
}

.pr-loop[data-active] .loop-path {
  stroke: var(--deck-factory);
}

.pr-loop[data-active] .loop-tip {
  fill: var(--deck-factory);
}
</style>
