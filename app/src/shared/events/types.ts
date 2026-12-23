import { z } from 'zod'

type EventBase = {
  id: string
  title: string
  startAt: string
  endAt: string | null
  allDay: boolean
  timezone: string
  createdAt: string
  updatedAt: string
}

/** Event espelhado do Google Calendar (única fonte de Events). */
export type EventPublic = EventBase & {
  source: 'google'
  externalId: string
  googleAccountId: string
  googleCalendarId: string
  calendarSummary: string | null
}

const eventBasePublicSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  startAt: z.string().min(1),
  endAt: z.string().min(1).nullable(),
  allDay: z.boolean(),
  timezone: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const eventPublicSchema = eventBasePublicSchema.extend({
  source: z.literal('google'),
  externalId: z.string().min(1),
  googleAccountId: z.string().min(1),
  googleCalendarId: z.string().min(1),
  calendarSummary: z.string().nullable(),
})

export function parseEventsJson(input: unknown): EventPublic[] | null {
  const parsed = z.array(eventPublicSchema).safeParse(input)
  return parsed.success ? parsed.data : null
}
