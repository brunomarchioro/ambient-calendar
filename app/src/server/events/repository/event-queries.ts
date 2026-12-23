import { asc, eq } from 'drizzle-orm'
import { createDb, type AppDb } from '@/server/common/infra/db'
import { events } from '@/server/events/repository/schema'
import { calendarSummaryByEventKeys } from '@/server/google/repository/google-queries'
import { parseEventRow } from '@/server/events/services/parse-event-row'
import type { EventPublic } from '@/shared/events/types'

export async function listEvents(db: D1Database | AppDb): Promise<EventPublic[]> {
  const drizzle = typeof db === 'object' && 'select' in db ? db : createDb(db)
  const rows = await drizzle.select().from(events).orderBy(asc(events.startAt))
  const summaries = await calendarSummaryByEventKeys(db)
  return rows.flatMap((row): EventPublic[] => {
    const event = parseEventRow(row)
    if (!event) return []
    const calendarSummary =
      summaries.get(`${event.googleAccountId}:${event.googleCalendarId}`) ?? null
    return [{ ...event, calendarSummary }]
  })
}

export async function listDeviceEventRows(db: D1Database | AppDb) {
  const drizzle = typeof db === 'object' && 'select' in db ? db : createDb(db)
  return drizzle
    .select({
      id: events.id,
      title: events.title,
      startAt: events.startAt,
      endAt: events.endAt,
      allDay: events.allDay,
    })
    .from(events)
    .where(eq(events.source, 'google'))
}
