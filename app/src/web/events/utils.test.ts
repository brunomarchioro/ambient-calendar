import { expect, test } from 'vitest'
import { formatInTimeZone, instantFromWallClock } from '@/shared/common/instant'
import { parseEventsJson } from '@/shared/events/types'
import { SETTINGS_DEFAULTS, parseSettings } from '@/shared/settings/types'

const tz = SETTINGS_DEFAULTS.timezone

const google = {
  id: 'g1',
  source: 'google' as const,
  externalId: 'google-1',
  googleAccountId: 'acc-1',
  googleCalendarId: 'primary',
  calendarSummary: 'Pessoal',
  title: 'Sync',
  startAt: '2026-08-27T14:00:00-03:00',
  endAt: '2026-08-27T15:00:00-03:00',
  allDay: false,
  timezone: tz,
  createdAt: '2026-08-27T12:00:00.000Z',
  updatedAt: '2026-08-27T12:00:00.000Z',
}

test('instantFromWallClock formats in Settings timezone', () => {
  const instant = instantFromWallClock('2026-08-27T14:00', tz)
  expect(formatInTimeZone(instant, tz)).toBe('2026-08-27T14:00:00-03:00')
})

test('parseEventsJson only accepts Google Events', () => {
  expect(parseEventsJson([google])).toEqual([google])
  expect(parseEventsJson([{ ...google, source: 'manual', externalId: null }])).toBeNull()
})

test('settings form bounds match the API schema', () => {
  expect(parseSettings({ ...SETTINGS_DEFAULTS, reminderMinutes: 0 }).success).toBe(false)
  expect(parseSettings({ ...SETTINGS_DEFAULTS, reminderMinutes: 45 }).success).toBe(true)
  expect(parseSettings({ ...SETTINGS_DEFAULTS, lookaheadDays: 31 }).success).toBe(false)
  expect(parseSettings({ ...SETTINGS_DEFAULTS, showNextEvents: 6 }).success).toBe(false)
  expect(parseSettings({ ...SETTINGS_DEFAULTS, quietHours: true }).success).toBe(false)
})
