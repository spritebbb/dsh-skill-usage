/**
 * DSH skill-usage plugin — host side: registers the `skillUsage` session
 * projection unit that observes `skill` tool calls and user-explicit skill
 * invocations, then folds them into a `{ active, history }` wire value that
 * browser clients consume through the standard `useProjection('skillUsage')`
 * seat.
 *
 * @module dsh-skill-usage
 */
import type { Context } from '@deepseek-ai/cordis';
import type { SessionEvent } from '@deepseek-ai/dsh-session';
export type * from './types.ts';
export declare const name = "dsh-skill-usage";
/**
 * Skill-usage projection unit state (host): the most recently loaded or
 * user-invoked skill plus every distinct skill used so far, in first-use
 * order. Plain JSON (persisted-cache precondition).
 */
interface SkillUsageUnitState {
    /** Most recently loaded or user-invoked skill name, or null before any use. */
    active: string | null;
    /** Distinct skill names used in this session, in first-use order. */
    history: string[];
}
declare module '@deepseek-ai/dsh-session-projection/types' {
    interface SessionProjectionStateMap {
        skillUsage: SkillUsageUnitState;
    }
}
/**
 * Record one skill-use event into the projection state. `tool/call` events for
 * the `skill` tool and user messages carrying a `skill-invocation` source both
 * mark their skill as the active one and append it to first-use history.
 * Returns the same reference when the event is not a skill use.
 */
export declare function applySkillUsage(state: SkillUsageUnitState, event: SessionEvent): SkillUsageUnitState;
/**
 * Register the `skillUsage` session projection unit. The unit activates only
 * when a projection registry is composed (headless assemblies stay unaffected).
 * @param ctx - Cordis context.
 */
export declare function apply(ctx: Context): void;
//# sourceMappingURL=index.d.ts.map