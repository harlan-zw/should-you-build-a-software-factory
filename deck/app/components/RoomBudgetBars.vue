<script setup lang="ts">
import type { Question, Split } from '../../shared/room'
import { computed } from 'vue'
import { useRoom } from '~/composables/useRoom'
import { BUCKETS } from '../../shared/room'

/**
 * The room's average budget split, live. `actual` adds the speaker's own
 * split beside it. `byFactory` splits the room into those who run a
 * factory and those who don't. Shows only real answers.
 */
const { actual, byFactory = false, open } = defineProps<{
  actual?: Split
  byFactory?: boolean
  open?: Question
}>()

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
            <span class="track" aria-hidden="true">
              <span class="fill" :style="{ width: `${item.split?.[bucket.id] ?? 0}%` }" />
            </span>
            <span class="row-value deck-num">{{ item.split ? `${item.split[bucket.id]}%` : '–' }}</span>
          </span>
          <span v-if="!series.length" class="row" data-tone="empty">
            <span class="track" aria-hidden="true" />
          </span>
        </span>
      </li>
    </ul>
    <p class="foot">
      <span v-if="count">{{ count }} {{ count === 1 ? 'response' : 'responses' }}</span>
      <span v-else>No room data yet</span>
      <span v-if="stageError" class="warn">{{ stageError }}</span>
    </p>
  </figure>
</template>

<style scoped>
.budget {
  container-type: inline-size;
  display: grid;
  gap: 24px;
  min-width: 0;
  margin: 0;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 22px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.legend-item i {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: var(--tone);
}

.buckets {
  display: grid;
  gap: 22px;
}

.bucket {
  display: grid;
  grid-template-columns: 330px minmax(0, 1fr);
  align-items: center;
  gap: 32px;
}

.bucket-name {
  color: var(--ui-text-highlighted);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
}

.rows {
  display: grid;
  gap: 8px;
}

.row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 84px;
  align-items: center;
  gap: 18px;
}

.buckets[data-solo] .row {
  grid-template-columns: minmax(0, 1fr) 84px;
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
  font-size: 20px;
  white-space: nowrap;
}

.track {
  display: block;
  height: 22px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--deck-track);
}

.fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--tone);
  transition: width 700ms var(--deck-ease);
}

.row-value {
  color: var(--tone);
  font-size: 28px;
  text-align: right;
}

[data-tone='me'] {
  --tone: var(--deck-factory);
}

[data-tone='room'] {
  --tone: var(--deck-human);
}

[data-tone='room-dim'] {
  --tone: color-mix(in oklab, var(--deck-human) 50%, var(--ui-text-dimmed));
}

.foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 22px;
}

.warn {
  color: var(--deck-fail);
}

/* Narrow placements stack the bucket name above its bars. */
@container (width < 900px) {
  .bucket {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .bucket-name {
    font-size: 26px;
  }

  .row {
    grid-template-columns: 110px minmax(0, 1fr) 72px;
    gap: 14px;
  }

  .buckets[data-solo] .row {
    grid-template-columns: minmax(0, 1fr) 72px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fill {
    transition: none;
  }
}
</style>
