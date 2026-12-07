import { defineWebSocketHandler } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'
import { parseLiveReactionBody, parseLiveSlideBody } from '../../shared/live'
import {
  getLiveState,
  notifyViewerChange,
  recordLiveReaction,
  registerWsPeer,
  setLiveSlide,
  unregisterWsPeer,
} from '../utils/live-store'
import { checkStageKey } from '../utils/room'

function extractDurable(peer: unknown) {
  return (peer as { _internal?: { durable?: Parameters<typeof registerWsPeer>[1] } } | null)?._internal?.durable ?? null
}

/**
 * Real-time WebSocket hub for live slide sync + audience reactions.
 * Runs inside Cloudflare `$DurableObject` (Hibernating WebSockets) in production
 * and natively via crossws in local `nuxt dev`.
 */
export default defineWebSocketHandler({
  async open(peer) {
    const durable = extractDurable(peer)
    peer.subscribe('live')
    registerWsPeer(peer, durable)
    const state = await getLiveState()
    peer.send(JSON.stringify({ _tag: 'state', state }))
    void notifyViewerChange(durable)
  },

  async message(peer, message) {
    const durable = extractDurable(peer)
    registerWsPeer(peer, durable)
    let parsedJson: unknown
    try {
      parsedJson = JSON.parse(message.text())
    }
    catch {
      return
    }
    if (typeof parsedJson !== 'object' || parsedJson === null)
      return
    const msg = parsedJson as { _tag?: string, roomKey?: string }
    if (msg._tag === 'ping') {
      peer.send(JSON.stringify({ _tag: 'pong' }))
      return
    }
    if (msg._tag === 'react') {
      const parsed = parseLiveReactionBody(parsedJson)
      if (parsed._tag === 'Ok')
        await recordLiveReaction(parsed.value.emoji, parsed.value.slide, parsed.value.deviceId)
      return
    }
    if (msg._tag === 'slide') {
      const configured = String(useRuntimeConfig().roomStageKey ?? '')
      if (checkStageKey(configured, typeof msg.roomKey === 'string' ? msg.roomKey : undefined)._tag === 'Err')
        return
      const parsed = parseLiveSlideBody(parsedJson)
      if (parsed._tag === 'Ok')
        await setLiveSlide(parsed.value.index, parsed.value.click)
    }
  },

  close(peer) {
    const durable = extractDurable(peer)
    peer.unsubscribe('live')
    unregisterWsPeer(peer)
    void notifyViewerChange(durable)
  },
})
