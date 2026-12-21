import type { SessionId } from '@deepseek-ai/dsh-api-remotes/client'

export type StageReleaseMode = 'manual' | 'automatic'

export const WORKSPACE_WRITE = 'workspace-write'
export const STAGE_RELEASE_MODES = ['manual', 'automatic'] as const

/** The synthetic menu ID keeps the stage-release choice separate from the native preset. */
export function stageReleaseChoice(mode: StageReleaseMode): string {
  return `${WORKSPACE_WRITE}:${mode}`
}

/** Decode a stage-release menu ID without accepting arbitrary native permission values. */
export function stageReleaseMode(id: string): StageReleaseMode | undefined {
  return STAGE_RELEASE_MODES.find(mode => stageReleaseChoice(mode) === id)
}

/** Read or save the current session's stage-release preference through the authenticated workbench. */
export async function requestStageRelease(sessionId: SessionId, mode?: StageReleaseMode,
  signal?: AbortSignal): Promise<StageReleaseMode> {
  const query = new URLSearchParams({ view: 'stage_release', session_id: sessionId })
  const response = await fetch(`api/benchforge/workbench?${query}`, {
    credentials: 'same-origin',
    signal: signal ?? AbortSignal.timeout(10_000),
    ...(mode === undefined ? {} : {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ mode }),
    }),
  })
  if (!response.ok) throw new Error(`Stage release request failed: HTTP ${response.status}`)
  const result: unknown = await response.json()
  if (typeof result === 'object' && result !== null && 'mode' in result
    && (result.mode === 'manual' || result.mode === 'automatic')) return result.mode
  throw new Error('Invalid stage release response')
}
