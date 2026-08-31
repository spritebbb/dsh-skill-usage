/**
 * DSH skill-usage plugin — host side: registers the `skillUsage` session
 * projection unit that observes `skill` tool calls and user-explicit skill
 * invocations, then folds them into a `{ active, history }` wire value that
 * browser clients consume through the standard `useProjection('skillUsage')`
 * seat.
 *
 * @module dsh-skill-usage
 */

import type { Context } from '@deepseek-ai/cordis'
import { z as zod } from 'zod'
import type { ZodType } from 'zod'
import type { SessionEvent } from '@deepseek-ai/dsh-session'
// Type-only: pulls the dsh-skill MessageSourceMap merge (the `skill-invocation` source kind).
import type {} from '@deepseek-ai/dsh-skill'
// Type-only: resolves ctx.sessionProjections for the optional projection child.
import type {} from '@deepseek-ai/dsh-session-projection'
import type { SkillUsageProjection } from './types.ts'

export type * from './types.ts'

export const name = 'dsh-skill-usage'

/**
 * Skill-usage projection unit state (host): the most recently loaded or
 * user-invoked skill plus every distinct skill used so far, in first-use
 * order. Plain JSON (persisted-cache precondition).
 */
interface SkillUsageUnitState {
  /** Most recently loaded or user-invoked skill name, or null before any use. */
  active: string | null
  /** Distinct skill names used in this session, in first-use order. */
  history: string[]
}

declare module '@deepseek-ai/dsh-session-projection/types' {
  interface SessionProjectionStateMap {
    skillUsage: SkillUsageUnitState
  }
}

/** Host-side projection state schema, matching the wire shape one to one. */
const skillUsageUnitStateSchema: ZodType<SkillUsageUnitState> = zod.object({
  active: zod.string().nullable(),
  history: zod.array(zod.string()),
}).strict()

/** Wire payload schema of the `skillUsage` projection. */
const skillUsageProjectionSchema: ZodType<SkillUsageProjection> = zod.object({
  active: zod.string().nullable(),
  history: zod.array(zod.string()),
}).strict()

/** Initial skill-usage projection state for an empty log. */
function emptySkillUsageState(): SkillUsageUnitState {
  return { active: null, history: [] }
}

/** Extract the skill name from the `skill` tool call's raw arguments JSON. */
function skillNameFromToolArguments(argumentsRaw: string): string | undefined {
  try {
    const parsed = JSON.parse(argumentsRaw) as unknown
    if (typeof parsed !== 'object' || parsed === null) return undefined
    const name = (parsed as Record<string, unknown>).name
    return typeof name === 'string' && name !== '' ? name : undefined
  } catch {
    // A malformed or still-streaming arguments string carries no usable name.
    return undefined
  }
}

/**
 * Record one skill-use event into the projection state. `tool/call` events for
 * the `skill` tool and user messages carrying a `skill-invocation` source both
 * mark their skill as the active one and append it to first-use history.
 * Returns the same reference when the event is not a skill use.
 */
export function applySkillUsage(state: SkillUsageUnitState, event: SessionEvent): SkillUsageUnitState {
  let name: string | undefined
  if (event.type === 'tool/call' && event.data.name === 'skill') {
    name = skillNameFromToolArguments(event.data.arguments)
  } else if (event.type === 'user/message' && event.data.source.kind === 'skill-invocation') {
    name = event.data.source.name
  }
  if (name === undefined || state.active === name) return state
  const history = state.history.includes(name) ? state.history : [...state.history, name]
  return { active: name, history }
}

/**
 * Register the `skillUsage` session projection unit. The unit activates only
 * when a projection registry is composed (headless assemblies stay unaffected).
 * @param ctx - Cordis context.
 */
export function apply(ctx: Context): void {
  ctx.inject(['sessionProjections'], (projectionCtx) => {
    projectionCtx.sessionProjections.register<'skillUsage', SkillUsageUnitState>({
      key: 'skillUsage',
      stateSchema: skillUsageUnitStateSchema,
      init: emptySkillUsageState,
      apply: applySkillUsage,
      wire: {
        viewSchema: skillUsageProjectionSchema,
        view: (state) => ({ active: state.active, history: state.history }),
      },
      stateVersion: 1,
    })
  })
}