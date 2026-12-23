import { createDb } from '@/server/common/infra/db'
import { listEvents } from '@/server/events/repository/event-queries'
import type { EventPublic } from '@/shared/events/types'

export async function listEventsUseCase(db: D1Database): Promise<EventPublic[]> {
  return listEvents(createDb(db))
}
