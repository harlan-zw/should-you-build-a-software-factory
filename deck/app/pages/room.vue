<script setup lang="ts">
import type { Answers, Factory, Role, Tradeoff, Vote } from '#shared/room'
import { StorageSerializers, useLocalStorage } from '@vueuse/core'
import { useHead } from 'nuxt/app'
import { computed, ref, shallowRef } from 'vue'
import { cornerLabel, FACTORIES, leaning, pointOf, ROLES, TRADEOFFS, VOTES } from '#shared/room'
import { roomErrorMessage, useRoomState } from '~/composables/useRoom'

/**
 * The audience's phone page. Five taps: role, factory, then three either-or
 * trade-offs. The last tap sends. Then a waiting screen shows where you sit.
 * When the stage opens the block question, the finding card shows.
 */

/** The Review comment on the "What I see before I merge" slide, as captured. */
const FINDING = {
  where: 'unjs/unhead #1104',
  status: 'Ready',
  score: '94/100',
  summary: 'No issues found in d424b95.',
  followUps: '2 follow-ups · none block merge',
} as const

const STEPS = 2 + TRADEOFFS.length

useHead({ title: 'Room · Should You Build a Software Factory?' })

/** Random id without `crypto.randomUUID`, which needs a secure context. */
function newDeviceId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

const deviceId = useLocalStorage('roomDeviceId', newDeviceId)
const savedAnswers = useLocalStorage<unknown>('roomAnswers', null, { serializer: StorageSerializers.object })
const voteSent = useLocalStorage<Vote | ''>('roomVote', '')

/** Stored by an older page or edited by hand: trust it only when every answer is one its trade-off offers. */
const answersSent = computed<Answers | null>(() => {
  const value = savedAnswers.value as Record<string, unknown> | null
  if (!value || typeof value !== 'object')
    return null
  const valid = TRADEOFFS.every(tradeoff => tradeoff.options.some(option => option.corner === value[tradeoff.id]))
  return valid ? value as Answers : null
})
const myPoint = computed(() => answersSent.value && pointOf(answersSent.value))
const myLean = computed(() => {
  const corner = myPoint.value && leaning(myPoint.value)
  return corner ? cornerLabel(corner) : null
})

const { state, error: pollError, refresh } = useRoomState(2000)
const question = computed(() => state.value?.stage.question ?? null)

type Step
  = | { _tag: 'Role' }
    | { _tag: 'Factory', role: Role }
    | { _tag: 'Tradeoff', role: Role, factory: Factory, index: number, answers: Partial<Answers> }

const step = shallowRef<Step>({ _tag: 'Role' })
const sending = ref(false)
const sendError = ref<string | null>(null)

const stepNumber = computed(() => {
  if (step.value._tag === 'Role')
    return 1
  if (step.value._tag === 'Factory')
    return 2
  return 3 + step.value.index
})
const tradeoff = computed<Tradeoff | null>(() => step.value._tag === 'Tradeoff' ? TRADEOFFS[step.value.index] ?? null : null)

function chooseRole(role: Role) {
  step.value = { _tag: 'Factory', role }
}

function chooseFactory(factory: Factory) {
  if (step.value._tag === 'Factory')
    step.value = { _tag: 'Tradeoff', role: step.value.role, factory, index: 0, answers: {} }
}

async function answer(corner: string) {
  const current = step.value
  if (current._tag !== 'Tradeoff' || !tradeoff.value)
    return
  const answers = { ...current.answers, [tradeoff.value.id]: corner }
  if (current.index + 1 < TRADEOFFS.length) {
    step.value = { ...current, index: current.index + 1, answers }
    return
  }
  // The last tap sends. On failure the question stays, so a second tap retries.
  step.value = { ...current, answers }
  if (await send({ role: current.role, factory: current.factory, answers })) {
    savedAnswers.value = answers
    step.value = { _tag: 'Role' }
  }
}

function back() {
  sendError.value = null
  const current = step.value
  if (current._tag === 'Tradeoff' && current.index > 0)
    step.value = { ...current, index: current.index - 1 }
  else if (current._tag === 'Tradeoff')
    step.value = { _tag: 'Factory', role: current.role }
  else if (current._tag === 'Factory')
    step.value = { _tag: 'Role' }
}

function restart() {
  savedAnswers.value = null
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

async function submitVote(vote: Vote) {
  if (await send({ vote }))
    voteSent.value = vote
}

const view = computed(() => {
  if (!state.value)
    return 'loading'
  if (question.value === 'block')
    return 'vote'
  if (question.value === 'survey' && !answersSent.value)
    return 'steps'
  return 'waiting'
})
</script>

<template>
  <div class="room">
    <main class="room-main">
      <section v-if="view === 'loading'" class="screen">
        <h1>Connecting to the room…</h1>
        <p v-if="pollError" class="error">
          {{ pollError }}
        </p>
      </section>

      <template v-else-if="view === 'steps'">
        <p class="step-count">
          <DeckCellBar class="step-cells" :value="stepNumber" :max="STEPS" :cells="STEPS" owner="room" aria-hidden="true" />
          {{ stepNumber }} of {{ STEPS }}
        </p>

        <section v-if="step._tag === 'Role'" class="screen">
          <h1>What is your role?</h1>
          <div class="choices">
            <button v-for="role in ROLES" :key="role.id" type="button" class="choice" @click="chooseRole(role.id)">
              <DeckChip owner="room" class="choice-chip">
                {{ role.label }}
              </DeckChip>
            </button>
          </div>
        </section>

        <section v-else-if="step._tag === 'Factory'" class="screen">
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

        <section v-else-if="tradeoff" :key="tradeoff.id" class="screen">
          <h1>{{ tradeoff.prompt }}</h1>
          <div class="choices">
            <button
              v-for="option in tradeoff.options"
              :key="option.corner"
              type="button"
              class="choice"
              :aria-pressed="step._tag === 'Tradeoff' && step.answers[tradeoff.id] === option.corner"
              :disabled="sending"
              @click="answer(option.corner)"
            >
              <DeckChip owner="room" class="choice-chip">
                {{ option.label }}
              </DeckChip>
            </button>
          </div>
          <p v-if="sendError" class="error" role="alert">
            {{ sendError }} Tap your answer again to retry.
          </p>
          <p v-else-if="sending" class="hint" aria-live="polite">
            Sending…
          </p>
          <button type="button" class="link" @click="back">
            Back
          </button>
        </section>
      </template>

      <section v-else-if="view === 'vote'" class="screen">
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
        <template v-if="myPoint">
          <h1 v-if="myLean">
            You lean toward {{ myLean }}.
          </h1>
          <h1 v-else>
            You sit in the middle.
          </h1>
          <RoomTrianglePlot class="mine" :side="220" :dots="[{ point: myPoint, runs: true }]" :cell="18" :label="15" />
          <p class="hint">
            Watch the screen for the rest of the room. Keep this page open; it updates by itself.
          </p>
          <button v-if="question === 'survey'" type="button" class="link" @click="restart">
            Change my answers
          </button>
        </template>
        <template v-else>
          <h1>The next question opens soon.</h1>
          <p class="hint">
            Keep this page open. It updates by itself.
          </p>
        </template>
        <p v-if="pollError" class="error">
          {{ pollError }}
        </p>
      </section>

      <p class="talk">
        Should You Build a Software Factory?
      </p>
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
  padding: var(--deck-s-5) var(--deck-s-4) 48px;
}

.screen {
  display: grid;
  gap: var(--deck-s-4);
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

  width: 88px;
}

/* Room cells are outlined ink with a dot field, as on the stage. */
.step-count :deep(.cell-bar .cell.full) {
  box-shadow: inset 0 0 0 2px var(--ui-text-highlighted);
  background: radial-gradient(circle, var(--ui-text-highlighted) 1px, transparent 1.5px) center / 4px 4px;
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

.mine {
  justify-self: center;
  width: 100%;
  max-width: 340px;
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

.talk {
  margin-top: var(--deck-s-6);
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
}
</style>
