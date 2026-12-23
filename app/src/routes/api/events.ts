import { createFileRoute } from '@tanstack/react-router'
import { env } from 'cloudflare:workers'
import { listEventsUseCase } from '@/server/events/use-cases/list-events'

// GET /api/events — Events espelhados do Google Calendar (somente leitura).
export const Route = createFileRoute('/api/events')({
  server: {
    handlers: {
      GET: async () => Response.json(await listEventsUseCase(env.DB)),
    },
  },
})
