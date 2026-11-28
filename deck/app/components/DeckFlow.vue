<script setup lang="ts">
export interface DeckFlowStep {
  icon: string
  title: string
  detail?: string
  /** Who acts at this step. People are amber, the factory is violet. */
  owner?: 'me' | 'you' | 'factory'
  /** A measured count for this step, with its own unit. */
  stat?: { value: string, label: string }
}

const { steps, label } = defineProps<{ steps: DeckFlowStep[], label: string }>()

const owners = { me: 'Me', you: 'You', factory: 'Factory' } as const
</script>

<template>
  <ol class="flow" :aria-label="label">
    <template v-for="(step, index) in steps" :key="step.title">
      <li v-if="index" class="flow-link deck-fade" :style="{ '--i': index }" aria-hidden="true">
        <DeckFlowLink />
      </li>
      <li class="flow-step deck-panel deck-rise" :data-owner="step.owner" :style="{ '--i': index }">
        <span v-if="step.owner" class="flow-owner">{{ owners[step.owner] }}</span>
        <span class="flow-icon">
          <UIcon :name="step.icon" />
        </span>
        <strong class="flow-title">{{ step.title }}</strong>
        <span v-if="step.detail" class="flow-detail">{{ step.detail }}</span>
        <span v-if="step.stat" class="flow-stat">
          <b class="deck-num">{{ step.stat.value }}</b>
          <span>{{ step.stat.label }}</span>
        </span>
      </li>
    </template>
  </ol>
</template>

<style scoped>
.flow {
  display: flex;
  align-items: stretch;
  width: 100%;
}

.flow-step {
  --tone: var(--deck-factory);
  position: relative;
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
  min-height: 400px;
  padding: 44px 40px 40px;
}

.flow-step[data-owner='me'],
.flow-step[data-owner='you'] {
  --tone: var(--deck-human);
}

.flow-owner {
  position: absolute;
  top: 40px;
  right: 36px;
  padding: 4px 14px;
  border: 1px solid color-mix(in oklab, var(--tone) 45%, transparent);
  border-radius: 999px;
  color: var(--tone);
  font-family: var(--font-mono);
  font-size: 20px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.flow-icon {
  display: grid;
  place-items: center;
  width: 104px;
  height: 104px;
  margin-bottom: 16px;
  border-radius: 26px;
  background: color-mix(in oklab, var(--tone) 15%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--tone) 30%, transparent);
  color: var(--tone);
  font-size: 56px;
}

.flow-title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 46px;
  font-weight: 650;
  letter-spacing: -0.01em;
  line-height: 1.1;
}

.flow-detail {
  color: var(--ui-text-toned);
  font-size: 30px;
  line-height: 1.3;
}

.flow-stat {
  display: grid;
  gap: 8px;
  width: 100%;
  margin-top: auto;
  padding-top: 24px;
  border-top: 1px solid var(--ui-border);
  color: var(--ui-text-toned);
  font-size: 24px;
  line-height: 1.25;
}

.flow-stat b {
  color: var(--tone);
  font-size: 52px;
}

.flow-link {
  display: flex;
  align-self: center;
}
</style>
