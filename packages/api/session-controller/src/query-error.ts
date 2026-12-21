/** Recognize the query provider's stable error code across plugin package instances. */
import type { SessionQueryErrorCode } from '@deepseek-ai/dsh-session-query'

export function hasQueryErrorCode(error: unknown, code: SessionQueryErrorCode): boolean {
  return error instanceof Error && 'code' in error && error.code === code
}
