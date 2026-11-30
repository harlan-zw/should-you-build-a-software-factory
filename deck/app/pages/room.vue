<script setup lang="ts">
import type { Bucket, Factory, Role, Split, Vote } from '../../shared/room'
import { useLocalStorage } from '@vueuse/core'
import { useHead } from 'nuxt/app'
import { computed, ref, shallowRef } from 'vue'
import { roomErrorMessage, useRoomState } from '~/composables/useRoom'
import { BUCKETS, EVEN_SPLIT, FACTORIES, rebalance, ROLES, VOTES } from '../../shared/room'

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
      <p class="eyebrow">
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
          Step 1 of 3
        </p>
        <h1>What is your role?</h1>
        <div class="choices">
          <button v-for="role in ROLES" :key="role.id" type="button" class="choice" @click="chooseRole(role.id)">
            {{ role.label }}
          </button>
        </div>
      </section>

      <section v-else-if="view === 'steps' && step._tag === 'Factory'" class="screen">
        <p class="step-count">
          Step 2 of 3
        </p>
        <h1>Do you run a software factory?</h1>
        <div class="choices">
          <button v-for="factory in FACTORIES" :key="factory.id" type="button" class="choice" @click="chooseFactory(factory.id)">
            {{ factory.label }}
          </button>
        </div>
        <button type="button" class="link" @click="back">
          Back
        </button>
      </section>

      <section v-else-if="view === 'steps' && step._tag === 'Split'" class="screen">
        <p class="step-count">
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
            {{ vote.label }}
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
.room {
  height: 100dvh;
  overflow-y: auto;
  background: var(--ui-bg);
  color: var(--ui-text);
  font-variant-numeric: tabular-nums;
}

.room-main {
  display: grid;
  gap: 20px;
  max-width: 560px;
  margin: 0 auto;
  padding: 24px 16px 48px;
}

.eyebrow {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 13px;
}

.screen {
  display: grid;
  gap: 16px;
}

h1 {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: var(--wght-title);
  line-height: 1.15;
  text-wrap: balance;
}

.step-count {
  color: var(--deck-human);
  font-family: var(--font-mono);
  font-size: 14px;
}

.hint {
  color: var(--ui-text-muted);
  font-size: 16px;
}

.choices {
  display: grid;
  gap: 12px;
}

.choice,
.primary {
  min-height: 64px;
  padding: 16px 20px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 14px;
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
  font-size: 20px;
  font-weight: 600;
  text-align: left;
  touch-action: manipulation;
}

.choice:active {
  border-color: var(--deck-human);
}

.choice[aria-pressed='true'] {
  border-color: var(--deck-human);
  background: color-mix(in oklab, var(--deck-human) 18%, var(--ui-bg-elevated));
  color: var(--deck-human);
}

.choice[data-vote='fold'][aria-pressed='true'] {
  border-color: var(--deck-factory);
  background: color-mix(in oklab, var(--deck-factory) 18%, var(--ui-bg-elevated));
  color: var(--deck-factory);
}

.primary {
  border-color: transparent;
  background: var(--deck-factory);
  color: var(--ui-bg);
  text-align: center;
}

.primary:disabled,
.choice:disabled {
  opacity: 0.6;
}

.link {
  justify-self: start;
  padding: 12px 0;
  color: var(--ui-text-muted);
  font-size: 16px;
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.sliders {
  display: grid;
  gap: 22px;
}

.slider {
  display: grid;
  gap: 8px;
  padding-bottom: 6px;
}

.slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.slider-name {
  color: var(--ui-text-highlighted);
  font-size: 18px;
  font-weight: 600;
}

.slider-value {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  font-family: var(--font-mono);
  white-space: nowrap;
}

.slider-value b {
  color: var(--deck-factory);
  font-size: 20px;
}

.slider-value span {
  color: var(--ui-text-dimmed);
  font-size: 14px;
}

.range {
  width: 100%;
  height: 36px;
  margin: 0;
  accent-color: var(--deck-factory);
  touch-action: pan-y;
  cursor: pointer;
}

.slider-detail {
  color: var(--ui-text-muted);
  font-size: 14px;
  line-height: 1.35;
}

.finding {
  display: grid;
  gap: 10px;
  padding: 18px;
  border: 1px solid var(--ui-border);
  border-radius: 14px;
  background: var(--ui-bg-elevated);
  font-size: 17px;
}

.finding-where {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 13px;
}

.finding-status {
  display: flex;
  align-items: center;
  gap: 8px;
}

.finding-status code {
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--ui-bg-accented);
  font-family: var(--font-mono);
  font-size: 15px;
}

.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--deck-pass);
}

.finding-follow {
  color: var(--ui-text-muted);
}

.error {
  color: var(--deck-fail);
  font-size: 16px;
}
</style>
