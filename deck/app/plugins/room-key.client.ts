import { useSessionStorage } from '@vueuse/core'
import { defineNuxtPlugin } from 'nuxt/app'

/**
 * Keeps `?roomKey=` from the first deck URL for this tab. Slide navigation
 * drops the query, so the stage components read the key from here.
 */
export default defineNuxtPlugin(() => {
  const key = new URL(window.location.href).searchParams.get('roomKey')
  if (key)
    useSessionStorage('roomKey', '').value = key
})
