import { defineWebSocketHandler } from 'h3'
import { parseLiveReactionBody } from '../../shared/live'
import {
  getLiveState,
  notifyViewerChange,
  recordLiveReaction,
  registerWsPeer,
  unregisterWsPeer,
} from '../utils/live-store'

/**
 * Real-time WebSocket hub for live slide sync + audience reactions.
 * Runs inside Cloudflare `$DurableObject` (Hibernating WebSockets) in production
 * and natively via crossws in local `nuxt dev`.
 */
export default defineWebSocketHandler({
  async open(peer) {
    peer.subscribe('live')
    registerWsPeer(peer)
    const state = await getLiveState()
    peer.send(JSON.stringify({ _tag: 'state', state }))
    void notifyViewerChange()
  },

  async message(peer, message) {
    let parsedJson: unknown
    try {
      parsedJson = JSON.parse(message.text())
    }
    catch {
      return
    }
    if (typeof parsedJson !== 'object' || parsedJson === null)
      return
    const msg = parsedJson as { _tag?: string }
    if (msg._tag === 'ping') {
      peer.send(JSON.stringify({ _tag: 'pong' }))
      return
    }
    if (msg._tag === 'react') {
      const parsed = parseLiveReactionBody(parsedJson)
      if (parsed._tag === 'Ok')
        await recordLiveReaction(parsed.value.emoji, parsed.value.slide, parsed.value.deviceId)
    }
  },

  close(peer) {
    peer.unsubscribe('live')
    unregisterWsPeer(peer)
    void notifyViewerChange()
  },
})
