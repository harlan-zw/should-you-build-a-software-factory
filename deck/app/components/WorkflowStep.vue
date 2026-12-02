<script setup lang="ts">
/**
 * Where a slide sits in the factory's loop: Triage, CI, Review, Fix, Ship.
 * The same five steps as the band on the Hogwild slide, with this slide's step lit.
 */
export type WorkflowStepName = 'Triage' | 'CI' | 'Review' | 'Fix' | 'Ship'

const { step } = defineProps<{ step: WorkflowStepName }>()

const steps: { label: WorkflowStepName, icon: string }[] = [
  { label: 'Triage', icon: 'i-lucide-list-filter' },
  { label: 'CI', icon: 'i-lucide-circle-x' },
  { label: 'Review', icon: 'i-lucide-scan-search' },
  { label: 'Fix', icon: 'i-lucide-wrench' },
  { label: 'Ship', icon: 'i-lucide-rocket' },
]
</script>

<template>
  <ol class="workflow deck-corner deck-fade" :aria-label="`Step: ${step}`">
    <template v-for="(item, index) in steps" :key="item.label">
      <li v-if="index" class="arrow" aria-hidden="true">
        <UIcon name="i-lucide-chevron-right" />
      </li>
      <li class="item" :data-on="item.label === step || undefined" :aria-current="item.label === step ? 'step' : undefined">
        <UIcon :name="item.icon" class="icon" aria-hidden="true" />
        {{ item.label }}
      </li>
    </template>
  </ol>
</template>

<style scoped>
.workflow {
  display: flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.item {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-dimmed);
  font-family: var(--font-display);
  font-size: var(--deck-fs-small);
  font-weight: 620;
}

.icon {
  width: 26px;
  height: 26px;
}

/* This slide's step: the factory's colour, full ink. */
.item[data-on] {
  color: var(--ui-text-highlighted);
}

.item[data-on] .icon {
  color: var(--deck-factory);
}

.arrow {
  display: inline-flex;
  color: var(--ui-text-dimmed);
  font-size: 20px;
}
</style>
