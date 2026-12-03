import { defineEventHandler, setHeader } from 'h3'
import { getRoomState } from '../../utils/room-store'

export default defineEventHandler(async (event) => {
  setHeader(event, 'cache-control', 'no-store')
  return getRoomState()
})
