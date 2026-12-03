<script setup lang="ts">
/**
 * One mark per step of the ladder, so the step reads the same on every slide:
 * Tell is my amber bar, Skill an outlined cell, Code a solid grey cell, Automate the factory texture.
 */
export type LadderStep = 'tell' | 'skill' | 'code' | 'auto'

const { step, size = 36 } = defineProps<{ step: LadderStep, size?: number }>()
</script>

<template>
  <span class="mark" :data-step="step" :style="{ '--size': `${size}px` }" aria-hidden="true">
    <span :class="{ 'deck-tex': step === 'auto' }" :data-d="step === 'auto' ? 3 : undefined" />
  </span>
</template>

<style scoped>
.mark {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: var(--size);
  height: var(--size);
}

.mark > span {
  display: block;
  width: 100%;
  height: 100%;
}

.mark[data-step='tell'] > span {
  height: 40%;
  background: var(--deck-human);
}

.mark[data-step='skill'] > span {
  box-shadow: inset 0 0 0 3px var(--ui-text-highlighted);
}

.mark[data-step='code'] > span {
  background: var(--ui-text-toned);
}

.mark[data-step='auto'] > span {
  --tone: var(--deck-factory);
}
</style>
