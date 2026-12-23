import { httpFetch } from '@/server/common/infra/http-fetch'
import type { OAuthClientConfig } from '@/server/google/infra/google-oauth'
import { listEnabledSyncTargets } from '@/server/google/repository/google-queries'
import { d1MirrorStore } from '@/server/sync/repository/d1-mirror-store'
import { runScheduledSyncUseCase } from '@/server/sync/use-cases/run-scheduled-sync'
import type { Settings } from '@/shared/settings/types'

export async function runGoogleSyncUseCase(input: { db: D1Database; settings: Settings; oauth: OAuthClientConfig | null; log: { error: (...args: unknown[]) => void }; now: Date; items?: unknown[]; fixtureScope?: { googleAccountId: string; googleCalendarId: string } }) {
  const targets = await listEnabledSyncTargets(input.db)
  return runScheduledSyncUseCase({ settings: input.settings, oauth: input.oauth, targets, fetch: httpFetch, store: d1MirrorStore(input.db), db: input.db, now: input.now, log: input.log, items: input.items && targets.length === 0 ? input.items : undefined, fixtureScope: input.items && targets.length === 0 ? input.fixtureScope : undefined })
}
