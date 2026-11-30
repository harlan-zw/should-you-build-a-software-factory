import type { MaybeRefOrGetter } from 'vue'
import type { Question, RoomState } from '../../shared/room'
import { useIntervalFn, useSessionStorage } from '@vueuse/core'
import { useRoute } from 'nuxt/app'
import { onMounted, ref, shallowRef, toValue } from 'vue'
import { isStageRoute } from '../../shared/room'

/** The plain message from an API error, for display. */
export function roomErrorMessage(error: unknown): string {
  const data = (error as { data?: { message?: unknown } } | null)?.data
  if (typeof data?.message === 'string' && data.message)
    return data.message
  return error instanceof Error ? error.message : 'The room server did not answer.'
}

/** Polls `GET /api/room` while the caller is mounted. */
export function useRoomState(intervalMs: number) {
  const state = shallowRef<RoomState | null>(null)
  const error = ref<string | null>(null)

  function refresh() {
    return $fetch<RoomState>('/api/room')
      .then((value) => {
        state.value = value
        error.value = null
      })
      .catch((cause: unknown) => {
        // A poll miss is shown, and the next tick retries.
        error.value = roomErrorMessage(cause)
      })
  }

  const { resume } = useIntervalFn(refresh, intervalMs, { immediate: false })
  onMounted(() => {
    refresh()
    resume()
  })

  return { state, error, refresh }
}

/**
 * Opens a question on mount, but only on the audience-facing slide route.
 * Sends `x-room-key` from `sessionStorage.roomKey` when the deck has one.
 */
export function useRoomStage(open: MaybeRefOrGetter<Question | undefined>) {
  const route = useRoute()
  const roomKey = useSessionStorage('roomKey', '')
  const error = ref<string | null>(null)

  onMounted(() => {
    const question = toValue(open)
    if (!question || !isStageRoute(route.path))
      return
    $fetch('/api/room/stage', {
      method: 'POST',
      body: { question },
      headers: roomKey.value ? { 'x-room-key': roomKey.value } : {},
    }).catch((cause: unknown) => {
      error.value = `Room question not set: ${roomErrorMessage(cause)}`
    })
  })

  return { error }
}

/** Stage components: live room state, polled every 1.5 s, plus the optional question to open. */
export function useRoom(open: MaybeRefOrGetter<Question | undefined>) {
  const { state, error } = useRoomState(1500)
  const stage = useRoomStage(open)
  return { state, error, stageError: stage.error }
}
