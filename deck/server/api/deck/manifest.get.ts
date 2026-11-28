import { defineEventHandler } from 'h3'
import { slides } from '#deck/manifest'

/** The scanned slide list, for export tooling and the presenter. */
export default defineEventHandler(() => slides)
