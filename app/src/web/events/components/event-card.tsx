import type { EventPublic } from '@/shared/events/types'
import { Card, Chip } from '@heroui/react'

function eventWhen(event: EventPublic): string {
  if (event.allDay) {
    const start = event.startAt.slice(0, 10)
    const end = event.endAt ? event.endAt.slice(0, 10) : null
    return end ? `${start} → ${end}` : start
  }
  const start = event.startAt.slice(0, 16).replace('T', ' ')
  const end = event.endAt ? event.endAt.slice(0, 16).replace('T', ' ') : null
  return end ? `${start} → ${end}` : start
}

export function EventCard({ event }: { event: EventPublic }) {
  return (
    <Card>
      <Card.Content>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h3 className="font-semibold leading-none">{event.title}</h3>
            <p className="text-sm text-muted">{eventWhen(event)}</p>
          </div>
          {event.calendarSummary ? <Chip size="sm">{event.calendarSummary}</Chip> : null}
        </div>
      </Card.Content>
    </Card>
  )
}
