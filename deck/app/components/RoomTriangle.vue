<script setup lang="ts">
import type { Point, PointGroup, Question } from '#shared/room'
import type { RoomMark } from '~/components/RoomTrianglePlot.vue'
import { computed } from 'vue'
import { cornerLabel, leaning } from '#shared/room'
import { useRoom } from '~/composables/useRoom'

/**
 * Where the room sits on the fast, good, cheap triangle, live: one ink dot
 * per phone. `me` adds the speaker as amber cells. `byFactory` adds a key
 * that splits the room by who runs a factory. Shows only real answers.
 */
const { me = [], open, byFactory = false, aside = false, size = 640, cell = 12, label = 34 } = defineProps<{
  me?: RoomMark[]
  open?: Question
  byFactory?: boolean
  /** Puts the key beside the triangle instead of under it. */
  aside?: boolean
  /** Triangle side in px. */
  size?: number
  cell?: number
  label?: number
}>()

const { state, stageError } = useRoom(() => open)
const summary = computed(() => state.value?.summary ?? null)
const count = computed(() => summary.value?.count ?? 0)
const dots = computed(() => summary.value?.points ?? [])

function lean(point: Point | null) {
  const corner = point && leaning(point)
  return corner ? `leans ${cornerLabel(corner)}` : 'sits in the middle'
}

const groups = computed(() => {
  const empty: PointGroup = { count: 0, average: null }
  const { runs = empty, none = empty } = summary.value?.byFactory ?? {}
  return [
    { id: 'runs', label: 'Runs a factory', group: runs },
    { id: 'none', label: 'No factory yet', group: none },
  ]
})
</script>

<template>
  <figure class="triangle" :data-aside="aside || undefined">
    <!-- With the speaker's marks drawn, the key alone says the room is empty, so nothing crosses the amber line. -->
    <RoomTrianglePlot :side="size" :dots :me :cell :label :empty="me.length ? undefined : 'No answers yet'" />
    <figcaption class="key" aria-live="polite">
      <template v-if="byFactory && count">
        <span v-for="item in groups" :key="item.id" class="key-row">
          <i aria-hidden="true" :data-runs="item.id === 'runs' || undefined" />
          <span><b>{{ item.label }}</b> · {{ item.group.count }} · {{ item.group.count ? lean(item.group.average) : 'no answers' }}</span>
        </span>
      </template>
      <span v-else-if="count" class="key-row">
        <span><b>{{ count }}</b> {{ count === 1 ? 'phone' : 'phones' }}</span>
        <i aria-hidden="true" data-runs />
        <span>runs a factory</span>
        <i aria-hidden="true" />
        <span>not yet</span>
      </span>
      <span v-else class="key-row">Waiting for the first answer</span>
      <span v-if="stageError" class="warn">{{ stageError }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.triangle {
  display: grid;
  gap: var(--deck-s-4);
  min-width: 0;
  margin: 0;
}

.triangle[data-aside] {
  grid-template-columns: auto minmax(0, 34ch);
  align-items: center;
  gap: var(--deck-s-6);
}

.triangle[data-aside] .key {
  gap: var(--deck-s-4);
  font-size: var(--deck-fs-small);
}

.key {
  display: grid;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
}

.key-row {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-3);
}

.key-row b {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

/* The key's swatch is one dot, drawn like the plot's dots. */
.key-row i {
  flex: none;
  width: 18px;
  height: 18px;
  box-shadow: inset 0 0 0 2px var(--ui-text-highlighted);
}

.key-row i[data-runs] {
  background: var(--ui-text-highlighted);
}

.warn {
  color: var(--deck-fail);
  font-size: var(--deck-fs-caption);
}
</style>
