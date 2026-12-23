import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { eventsQueryOptions } from '@/web/events/api/events-query'
import { EventCard } from '@/web/events/components/event-card'
import { selectEventsInHorizon } from '@/shared/events/horizon'
import { settingsQueryOptions } from '@/web/settings/api/settings-query'

export function AgendaPage() {
  const eventsQuery = useQuery(eventsQueryOptions())
  const settingsQuery = useQuery(settingsQueryOptions())

  const settings = settingsQuery.data
  const upcoming = useMemo(() => {
    if (!eventsQuery.data || !settings) return []
    return selectEventsInHorizon(eventsQuery.data, {
      now: new Date(),
      lookaheadDays: settings.lookaheadDays,
      showNextEvents: settings.showNextEvents,
    })
  }, [eventsQuery.data, settings])

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Próximos Events</h2>
        <p className="text-sm text-muted">
          Os Events vêm do Google Calendar. Para criar ou alterar um Event, use o Google Calendar.
        </p>
        {eventsQuery.isPending || settingsQuery.isPending ? (
          <p className="text-sm text-muted">Carregando agenda…</p>
        ) : null}
        {eventsQuery.error ? (
          <p className="text-sm text-danger" role="alert">
            {eventsQuery.error.message}
          </p>
        ) : null}
        {eventsQuery.data && settings && upcoming.length === 0 ? (
          <div className="rounded-lg border px-4 py-8 text-center text-sm" role="status">
            Nenhum Event próximo neste horizonte.
          </div>
        ) : null}
        <div className="flex flex-col gap-3">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  )
}
