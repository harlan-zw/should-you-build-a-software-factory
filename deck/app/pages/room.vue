<script setup lang="ts">
import type { Bucket, Factory, Role, Split, Vote } from '#shared/room'
import { useLocalStorage } from '@vueuse/core'
import { useHead } from 'nuxt/app'
import { computed, ref, shallowRef } from 'vue'
import { BUCKETS, EVEN_SPLIT, FACTORIES, rebalance, ROLES, VOTES } from '#shared/room'
import { roomErrorMessage, useRoomState } from '~/composables/useRoom'

/**
 * The audience's phone page. Three taps and five sliders, then a waiting
 * screen. When the stage opens the block question, the finding card shows.
 */

/** The Review comment on the "What I see before I merge" slide, as captured. */
const FINDING = {
  where: 'unjs/unhead #1104',
  status: 'Ready',
  score: '94/100',
  summary: 'No issues found in d424b95.',
  followUps: '2 follow-ups · none block merge',
} as const

const BUDGET_USD = 1000
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

useHead({ title: 'Room · Should You Build a Software Factory?' })

/** Random id without `crypto.randomUUID`, which needs a secure context. */
function newDeviceId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

const deviceId = useLocalStorage('roomDeviceId', newDeviceId)
const budgetSent = useLocalStorage('roomBudgetSent', false)
const voteSent = useLocalStorage<Vote | ''>('roomVote', '')

const { state, error: pollError, refresh } = useRoomState(2000)
const question = computed(() => state.value?.stage.question ?? null)

type Step
  = | { _tag: 'Role' }
    | { _tag: 'Factory', role: Role }
    | { _tag: 'Split', role: Role, factory: Factory }

const step = shallowRef<Step>({ _tag: 'Role' })
const split = ref<Split>({ ...EVEN_SPLIT })
/** Rebalance from the split as it stood when this slider was first moved, so dragging back undoes it. */
let anchor: { bucket: Bucket, split: Split } | null = null
const sending = ref(false)
const sendError = ref<string | null>(null)

function chooseRole(role: Role) {
  step.value = { _tag: 'Factory', role }
}

function chooseFactory(factory: Factory) {
  if (step.value._tag === 'Factory')
    step.value = { _tag: 'Split', role: step.value.role, factory }
}

function move(bucket: Bucket, value: number) {
  if (anchor?.bucket !== bucket)
    anchor = { bucket, split: { ...split.value } }
  split.value = rebalance(anchor.split, bucket, value)
}

function back() {
  sendError.value = null
  if (step.value._tag === 'Split')
    step.value = { _tag: 'Factory', role: step.value.role }
  else if (step.value._tag === 'Factory')
    step.value = { _tag: 'Role' }
}

function restart() {
  budgetSent.value = false
  step.value = { _tag: 'Role' }
}

function send(body: Record<string, unknown>) {
  sending.value = true
  sendError.value = null
  return $fetch('/api/room/response', { method: 'POST', body: { deviceId: deviceId.value, ...body } })
    .then(() => true)
    .catch((cause: unknown) => {
      sendError.value = roomErrorMessage(cause)
      refresh()
      return false
    })
    .finally(() => {
      sending.value = false
    })
}

async function submitBudget() {
  if (step.value._tag !== 'Split')
    return
  const sent = await send({ role: step.value.role, factory: step.value.factory, split: split.value })
  if (sent) {
    budgetSent.value = true
    step.value = { _tag: 'Role' }
  }
}

async function submitVote(vote: Vote) {
  if (await send({ vote }))
    voteSent.value = vote
}

const view = computed(() => {
  if (!state.value)
    return 'loading'
  if (question.value === 'block')
    return 'vote'
  if (question.value === 'budget' && !budgetSent.value)
    return 'steps'
  return 'waiting'
})
</script>

<template>
  <div class="room">
    <main class="room-main">
      <p class="deck-eyebrow">
        Should you build a software factory?
      </p>

      <section v-if="view === 'loading'" class="screen">
        <h1>Connecting to the room…</h1>
        <p v-if="pollError" class="error">
          {{ pollError }}
        </p>
      </section>

      <section v-else-if="view === 'steps' && step._tag === 'Role'" class="screen">
        <p class="step-count">
          <DeckCellBar class="step-cells" :value="1" :max="3" :cells="3" owner="room" aria-hidden="true" />
          Step 1 of 3
        </p>
        <h1>What is your role?</h1>
        <div class="choices">
          <button v-for="role in ROLES" :key="role.id" type="button" class="choice" @click="chooseRole(role.id)">
            <DeckChip owner="room" class="choice-chip">
              {{ role.label }}
            </DeckChip>
          </button>
        </div>
      </section>

      <section v-else-if="view === 'steps' && step._tag === 'Factory'" class="screen">
        <p class="step-count">
          <DeckCellBar class="step-cells" :value="2" :max="3" :cells="3" owner="room" aria-hidden="true" />
          Step 2 of 3
        </p>
        <h1>Do you run a software factory?</h1>
        <div class="choices">
          <button v-for="factory in FACTORIES" :key="factory.id" type="button" class="choice" @click="chooseFactory(factory.id)">
            <DeckChip owner="room" class="choice-chip">
              {{ factory.label }}
            </DeckChip>
          </button>
        </div>
        <button type="button" class="link" @click="back">
          Back
        </button>
      </section>

      <section v-else-if="view === 'steps' && step._tag === 'Split'" class="screen">
        <p class="step-count">
          <DeckCellBar class="step-cells" :value="3" :max="3" :cells="3" owner="room" aria-hidden="true" />
          Step 3 of 3
        </p>
        <h1>You have US{{ usd.format(BUDGET_USD) }} for agents. Where does it go?</h1>
        <p class="hint">
          Move one slider. The others adjust so the total stays 100%.
        </p>
        <ul class="sliders">
          <li v-for="bucket in BUCKETS" :key="bucket.id" class="slider">
            <div class="slider-head">
              <span class="slider-name">{{ bucket.label }}</span>
              <span class="slider-value">
                <b>{{ split[bucket.id] }}%</b>
                <span>{{ usd.format(BUDGET_USD * split[bucket.id] / 100) }}</span>
              </span>
            </div>
            <p class="slider-detail">
              {{ bucket.detail }}
            </p>
            <span class="slider-track">
              <DeckCellBar class="slider-cells" :value="split[bucket.id]" :max="100" :cells="20" owner="room" aria-hidden="true" />
              <input
                type="range"
                class="range"
                min="0"
                max="100"
                step="1"
                :value="split[bucket.id]"
                :aria-label="`${bucket.label}, percent of budget`"
                :aria-valuetext="`${split[bucket.id]} percent, ${usd.format(BUDGET_USD * split[bucket.id] / 100)}`"
                @input="move(bucket.id, ($event.target as HTMLInputElement).valueAsNumber)"
              >
            </span>
          </li>
        </ul>
        <p v-if="sendError" class="error" role="alert">
          {{ sendError }}
        </p>
        <button type="button" class="primary" :disabled="sending" @click="submitBudget">
          {{ sending ? 'Sending…' : 'Submit' }}
        </button>
        <button type="button" class="link" @click="back">
          Back
        </button>
      </section>

      <section v-else-if="view === 'vote'" class="screen">
        <p class="step-count">
          New question
        </p>
        <h1>Block or not?</h1>
        <article class="finding">
          <p class="finding-where">
            Review · {{ FINDING.where }}
          </p>
          <p class="finding-status">
            <span class="dot" aria-hidden="true" />
            <strong>{{ FINDING.status }}</strong> · <code>{{ FINDING.score }}</code>
          </p>
          <p>{{ FINDING.summary }}</p>
          <p class="finding-follow">
            {{ FINDING.followUps }}
          </p>
        </article>
        <div class="choices">
          <button
            v-for="vote in VOTES"
            :key="vote.id"
            type="button"
            class="choice"
            :data-vote="vote.id"
            :aria-pressed="voteSent === vote.id"
            :disabled="sending"
            @click="submitVote(vote.id)"
          >
            <DeckChip owner="room" class="choice-chip">
              {{ vote.label }}
            </DeckChip>
          </button>
        </div>
        <p v-if="sendError" class="error" role="alert">
          {{ sendError }}
        </p>
        <p v-else-if="voteSent" class="hint" aria-live="polite">
          Vote sent. Tap the other option to change it.
        </p>
      </section>

      <section v-else class="screen">
        <h1 v-if="budgetSent">
          Thanks. Watch the screen.
        </h1>
        <h1 v-else>
          The next question opens soon.
        </h1>
        <p class="hint">
          Keep this page open. It updates by itself.
        </p>
        <button v-if="budgetSent && question === 'budget'" type="button" class="link" @click="restart">
          Change my answer
        </button>
        <p v-if="pollError" class="error">
          {{ pollError }}
        </p>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* The phone page speaks the deck's language at phone size: the same type
   tokens, remapped once here, and the room drawn in plain ink. */
.room {
  --deck-fs-caption: 13px;
  --deck-fs-meta: 14px;
  --deck-fs-small: 16px;
  --deck-fs-body: 18px;
  --deck-fs-lead: 20px;
  --deck-fs-card: 24px;
  --deck-fs-heading: 28px;
  --deck-dot: 2px;

  height: 100dvh;
  overflow-y: auto;
  background: var(--ui-bg);
  color: var(--ui-text);
  font-size: var(--deck-fs-body);
  font-variant-numeric: tabular-nums;
}

.room-main {
  display: grid;
  gap: var(--deck-s-4);
  max-width: 560px;
  margin: 0 auto;
  padding: var(--deck-s-4) var(--deck-s-3) 48px;
}

.room .deck-eyebrow {
  font-size: var(--deck-fs-caption);
}

.screen {
  display: grid;
  gap: var(--deck-s-3);
}

h1 {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-heading);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  line-height: 1.15;
  text-wrap: balance;
}

.step-count {
  display: flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.step-cells {
  --cell-h: 12px;
  --cell-gap: 4px;

  width: 48px;
}

.hint {
  color: var(--ui-text-muted);
  font-size: var(--deck-fs-small);
}

.choices {
  display: grid;
  gap: var(--deck-s-2);
}

/* A choice is a room chip, stretched to a big tap target. */
.choice {
  display: block;
  width: 100%;
  padding: 0;
  text-align: left;
  touch-action: manipulation;
}

.choice .choice-chip {
  display: flex;
  width: 100%;
  min-height: 64px;
  gap: var(--deck-s-3);
  padding: var(--deck-s-3) var(--deck-s-4) var(--deck-s-3) var(--deck-s-3);
  border-color: var(--ui-border-accented);
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-lead);
  font-weight: 600;
  white-space: normal;
}

.choice:active .choice-chip,
.choice:focus-visible .choice-chip {
  border-color: var(--ui-text-highlighted);
}

.choice:focus-visible {
  outline: none;
}

/* Your choice fills the cell: ink, never a third accent. */
.choice[aria-pressed='true'] .choice-chip {
  border-color: var(--ui-text-highlighted);
  box-shadow: inset 0 0 0 1px var(--ui-text-highlighted);
}

.choice[aria-pressed='true'] .choice-chip :deep(.swatch) {
  background: var(--ui-text-highlighted);
}

.primary {
  min-height: 64px;
  padding: var(--deck-s-3) var(--deck-s-4);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-text-highlighted);
  color: var(--ui-bg);
  font-size: var(--deck-fs-lead);
  font-weight: 600;
  text-align: center;
  touch-action: manipulation;
}

.primary:disabled,
.choice:disabled {
  opacity: 0.6;
}

.link {
  justify-self: start;
  padding: var(--deck-s-2) 0;
  color: var(--ui-text-muted);
  font-size: var(--deck-fs-small);
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.sliders {
  display: grid;
  gap: var(--deck-s-4);
}

.slider {
  display: grid;
  gap: var(--deck-s-1);
}

.slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--deck-s-2);
}

.slider-name {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 600;
}

.slider-value {
  display: inline-flex;
  align-items: baseline;
  gap: var(--deck-s-1);
  font-family: var(--font-mono);
  white-space: nowrap;
}

.slider-value b {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-lead);
}

.slider-value span {
  color: var(--ui-text-dimmed);
  font-size: var(--deck-fs-meta);
}

.slider-detail {
  color: var(--ui-text-muted);
  font-size: var(--deck-fs-meta);
  line-height: 1.35;
}

/* The slider is a cell bar with the native range on top, so touch, keyboard
   and screen readers keep working. The thumb is one solid ink cell. */
.slider-track {
  --thumb-w: 22px;

  position: relative;
  display: block;
  height: 44px;
}

.slider-cells {
  --cell-h: 22px;
  --cell-gap: 3px;

  position: absolute;
  top: 50%;
  right: calc(var(--thumb-w) / 2);
  left: calc(var(--thumb-w) / 2);
  translate: 0 -50%;
}

/* Room cells are outlined ink with a dot field, as on the stage. */
.slider-track :deep(.cell-bar .cell.full),
.slider-track :deep(.cell-bar .cell.part),
.step-count :deep(.cell-bar .cell.full) {
  box-shadow: inset 0 0 0 2px var(--ui-text-highlighted);
  background: radial-gradient(circle, var(--ui-text-highlighted) 1px, transparent 1.5px) center / 4px 4px;
}

.range {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  background: transparent;
  touch-action: pan-y;
  cursor: pointer;
  appearance: none;
}

.range:focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 2px;
}

.range::-webkit-slider-runnable-track {
  height: 100%;
  background: transparent;
}

.range::-moz-range-track {
  height: 100%;
  background: transparent;
}

.range::-webkit-slider-thumb {
  width: var(--thumb-w);
  height: 44px;
  border: 3px solid var(--ui-bg);
  border-radius: 0;
  background: var(--ui-text-highlighted);
  appearance: none;
}

.range::-moz-range-thumb {
  width: var(--thumb-w);
  height: 44px;
  border: 3px solid var(--ui-bg);
  border-radius: 0;
  background: var(--ui-text-highlighted);
}

.finding {
  display: grid;
  gap: var(--deck-s-2);
  padding: var(--deck-s-3);
  border: 1px solid var(--ui-border);
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg-elevated);
  font-size: var(--deck-fs-body);
}

.finding-where {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}

.finding-status {
  display: flex;
  align-items: center;
  gap: var(--deck-s-1);
}

.finding-status code {
  padding: 2px 6px;
  border-radius: var(--deck-radius-chip);
  background: var(--ui-bg-accented);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
}

/* A passed check: green, the one place it is allowed. */
.dot {
  width: 14px;
  height: 14px;
  background: var(--deck-pass);
}

.finding-follow {
  color: var(--ui-text-muted);
}

.error {
  color: var(--deck-fail);
  font-size: var(--deck-fs-small);
}
</style>
