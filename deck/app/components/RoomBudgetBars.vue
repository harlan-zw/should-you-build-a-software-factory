<script setup lang="ts">
import type { Question, Split } from '#shared/room'
import { computed } from 'vue'
import { BUCKETS } from '#shared/room'
import { useRoom } from '~/composables/useRoom'

/**
 * The room's average budget split, live. `actual` adds the speaker's own
 * split beside it. `byFactory` splits the room into those who run a
 * factory and those who don't. Shows only real answers.
 *
 * Room as pixels: the room is plain ink. Its cells are outlined, and one
 * dot stands for each phone. The speaker's split is his decision, so it
 * is flat amber. Runs a factory is the denser ink; no factory is outline only.
 */
const { actual, byFactory = false, open, dots = true } = defineProps<{
  actual?: Split
  byFactory?: boolean
  open?: Question
  /** Draws one dot per response in the foot. Off where another dot field already counts the room. */
  dots?: boolean
}>()

/** Each cell is 5% of the budget. */
const CELLS = 20
/** Past this, the field stops growing and the count carries the rest. */
const MAX_DOTS = 240

interface Series { id: string, label: string, legend: string, tone: 'me' | 'room' | 'room-dim', split: Split | null }

const { state, stageError } = useRoom(() => open)
const summary = computed(() => state.value?.summary ?? null)
const count = computed(() => summary.value?.count ?? 0)

const series = computed<Series[]>(() => {
  const list: Series[] = []
  if (actual)
    list.push({ id: 'me', label: 'Me', legend: 'Me', tone: 'me', split: actual })
  if (count.value === 0)
    return list
  if (byFactory) {
    const { runs, none } = summary.value!.byFactory
    list.push({ id: 'runs', label: 'Factory', legend: `Runs a factory · ${runs.count}`, tone: 'room', split: runs.split })
    list.push({ id: 'none', label: 'No factory', legend: `No factory yet · ${none.count}`, tone: 'room-dim', split: none.split })
  }
  else {
    list.push({ id: 'room', label: 'Room', legend: 'Room', tone: 'room', split: summary.value!.split })
  }
  return list
})

/** One dot per phone. By factory, the dense dots run a factory and the rings do not. */
const field = computed(() => {
  const runs = byFactory ? (summary.value?.byFactory.runs.count ?? 0) : count.value
  const total = Math.min(count.value, MAX_DOTS)
  return Array.from({ length: total }, (_, index) => index < runs ? 'room' as const : 'room-dim' as const)
})
</script>

<template>
  <figure class="budget">
    <figcaption v-if="series.length > 1" class="legend">
      <span v-for="item in series" :key="item.id" class="legend-item" :data-tone="item.tone">
        <i aria-hidden="true" />{{ item.legend }}
      </span>
    </figcaption>
    <ul class="buckets" :data-solo="(series.length === 1 && series[0]!.tone !== 'me') || undefined">
      <li v-for="bucket in BUCKETS" :key="bucket.id" class="bucket">
        <span class="bucket-name">{{ bucket.label }}</span>
        <span class="rows">
          <span v-for="item in series" :key="item.id" class="row" :data-tone="item.tone">
            <span class="row-label">{{ item.label }}</span>
            <DeckCellBar
              class="cells"
              :value="item.split?.[bucket.id] ?? 0"
              :max="100"
              :cells="CELLS"
              :owner="item.tone === 'me' ? 'human' : 'room'"
              :label="`${item.label}: ${item.split ? `${item.split[bucket.id]}%` : 'no answers'}`"
            />
            <span class="row-value">{{ item.split ? `${item.split[bucket.id]}%` : '–' }}</span>
          </span>
          <span v-if="!series.length" class="row" data-tone="empty">
            <DeckCellBar class="cells" :value="0" :max="100" :cells="CELLS" owner="room" label="No room data yet" />
          </span>
        </span>
      </li>
    </ul>
    <p class="foot" aria-live="polite">
      <span class="count">
        <span v-if="dots && field.length" class="field" aria-hidden="true">
          <i v-for="(tone, index) in field" :key="index" :data-tone="tone" />
        </span>
        <span v-if="count">{{ count }} {{ count === 1 ? 'response' : 'responses' }}</span>
        <span v-else>No room data yet</span>
      </span>
      <span v-if="stageError" class="warn">{{ stageError }}</span>
    </p>
  </figure>
</template>

<style scoped>
.budget {
  container-type: inline-size;
  display: grid;
  gap: var(--deck-s-4);
  min-width: 0;
  margin: 0;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--deck-s-2) var(--deck-s-5);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
}

/* The legend swatch is one cell, drawn like the row's cells. */
.legend-item i {
  width: 22px;
  height: 22px;
}

.buckets {
  display: grid;
  gap: var(--deck-s-4);
}

.bucket {
  display: grid;
  grid-template-columns: 330px minmax(0, 1fr);
  align-items: center;
  gap: var(--deck-s-5);
}

.bucket-name {
  color: var(--ui-text-highlighted);
  font-size: var(--deck-fs-body);
  font-weight: 600;
  line-height: 1.15;
}

.rows {
  display: grid;
  gap: var(--deck-s-1);
}

.row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 96px;
  align-items: center;
  gap: var(--deck-s-4);
}

.buckets[data-solo] .row {
  grid-template-columns: minmax(0, 1fr) 96px;
}

.buckets[data-solo] .row-label {
  display: none;
}

.row[data-tone='empty'] {
  grid-template-columns: minmax(0, 1fr);
}

.row-label {
  color: var(--ui-text-muted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-caption);
  white-space: nowrap;
}

.cells {
  --cell-h: 26px;
  --cell-gap: 6px;
}

.row-value {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-small);
  font-weight: 600;
  line-height: 1;
  text-align: right;
}

.row[data-tone='me'] .row-label,
.row[data-tone='me'] .row-value {
  color: var(--deck-human);
}

.row[data-tone='room-dim'] .row-value {
  color: var(--ui-text-toned);
}

/* The room is plain ink: outlined cells. Runs a factory holds a dot field,
   no factory is the outline alone. These override DeckCellBar's solid fill. */
.row[data-tone='room'] :deep(.cell-bar .cell.full),
.row[data-tone='room'] :deep(.cell-bar .cell.part),
.legend-item[data-tone='room'] i {
  box-shadow: inset 0 0 0 2px var(--ui-text-highlighted);
  background: radial-gradient(circle, var(--ui-text-highlighted) 1.5px, transparent 2px) center / 6px 6px;
}

.row[data-tone='room-dim'] :deep(.cell-bar .cell.full),
.row[data-tone='room-dim'] :deep(.cell-bar .cell.part),
.legend-item[data-tone='room-dim'] i {
  box-shadow: inset 0 0 0 2px var(--ui-text-toned);
  background: transparent;
}

.legend-item[data-tone='me'] i {
  background: var(--deck-human);
}

.foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--deck-s-2) var(--deck-s-4);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.count {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--deck-s-2) var(--deck-s-3);
}

/* Room as pixels: one dot per phone. */
.field {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-width: 1000px;
}

.field i {
  width: 10px;
  height: 10px;
  background: var(--ui-text-highlighted);
}

.field i[data-tone='room-dim'] {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--ui-text-toned);
}

.warn {
  color: var(--deck-fail);
}

/* Narrow placements stack the bucket name above its bars. */
@container (width < 900px) {
  .bucket {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--deck-s-1);
  }

  .bucket-name {
    font-size: var(--deck-fs-small);
  }

  .row {
    grid-template-columns: 110px minmax(0, 1fr) 80px;
    gap: var(--deck-s-3);
  }

  .buckets[data-solo] .row {
    grid-template-columns: minmax(0, 1fr) 80px;
  }

  .cells {
    --cell-h: 22px;
    --cell-gap: 4px;
  }

  .field {
    max-width: 100%;
  }
}
</style>
