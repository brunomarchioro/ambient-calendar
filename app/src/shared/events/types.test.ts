import { expect, test } from 'vitest'
import { parseEventRow } from '@/server/events/services/parse-event-row'
import { SETTINGS_DEFAULTS } from '@/shared/settings/types'

const tz = SETTINGS_DEFAULTS.timezone

const googleRow = {
  id: 'g1',
  source: 'google',
  externalId: 'google-1',
  googleAccountId: 'acc-1',
  googleCalendarId: 'primary',
  title: 'Sync',
  startAt: '2026-08-27T17:00:00.000Z',
  endAt: null,
  allDay: 0,
  timezone: tz,
  createdAt: '2026-08-27T12:00:00.000Z',
  updatedAt: '2026-08-27T12:00:00.000Z',
}

test('parseEventRow builds a Google Event in its timezone', () => {
  expect(parseEventRow(googleRow)).toEqual({
    id: 'g1',
    source: 'google',
    externalId: 'google-1',
    googleAccountId: 'acc-1',
    googleCalendarId: 'primary',
    calendarSummary: null,
    title: 'Sync',
    startAt: '2026-08-27T14:00:00-03:00',
    endAt: null,
    allDay: false,
    timezone: tz,
    createdAt: '2026-08-27T12:00:00.000Z',
    updatedAt: '2026-08-27T12:00:00.000Z',
  })
})

test('parseEventRow drops Google rows without mirror keys', () => {
  expect(parseEventRow({ ...googleRow, externalId: null })).toBeNull()
  expect(parseEventRow({ ...googleRow, googleAccountId: null })).toBeNull()
  expect(parseEventRow({ ...googleRow, googleCalendarId: null })).toBeNull()
})

test('parseEventRow drops legacy manual rows', () => {
  expect(
    parseEventRow({
      ...googleRow,
      id: 'm1',
      source: 'manual',
      externalId: null,
      googleAccountId: null,
      googleCalendarId: null,
    }),
  ).toBeNull()
})
