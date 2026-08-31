/**
 * DSH skill-usage plugin — host side: registers the `skillUsage` session
 * projection unit that observes `skill` tool calls and user-explicit skill
 * invocations, then folds them into a `{ active, history }` wire value that
 * browser clients consume through the standard `useProjection('skillUsage')`
 * seat.
 *
 * @module dsh-skill-usage
 */
import { z as zod } from 'zod';
export const name = 'dsh-skill-usage';
/** Host-side projection state schema, matching the wire shape one to one. */
const skillUsageUnitStateSchema = zod.object({
    active: zod.string().nullable(),
    history: zod.array(zod.string()),
}).strict();
/** Wire payload schema of the `skillUsage` projection. */
const skillUsageProjectionSchema = zod.object({
    active: zod.string().nullable(),
    history: zod.array(zod.string()),
}).strict();
/** Initial skill-usage projection state for an empty log. */
function emptySkillUsageState() {
    return { active: null, history: [] };
}
/** Extract the skill name from the `skill` tool call's raw arguments JSON. */
function skillNameFromToolArguments(argumentsRaw) {
    try {
        const parsed = JSON.parse(argumentsRaw);
        if (typeof parsed !== 'object' || parsed === null)
            return undefined;
        const name = parsed.name;
        return typeof name === 'string' && name !== '' ? name : undefined;
    }
    catch {
        // A malformed or still-streaming arguments string carries no usable name.
        return undefined;
    }
}
/**
 * Record one skill-use event into the projection state. `tool/call` events for
 * the `skill` tool and user messages carrying a `skill-invocation` source both
 * mark their skill as the active one and append it to first-use history.
 * Returns the same reference when the event is not a skill use.
 */
export function applySkillUsage(state, event) {
    let name;
    if (event.type === 'tool/call' && event.data.name === 'skill') {
        name = skillNameFromToolArguments(event.data.arguments);
    }
    else if (event.type === 'user/message' && event.data.source.kind === 'skill-invocation') {
        name = event.data.source.name;
    }
    if (name === undefined || state.active === name)
        return state;
    const history = state.history.includes(name) ? state.history : [...state.history, name];
    return { active: name, history };
}
/**
 * Register the `skillUsage` session projection unit. The unit activates only
 * when a projection registry is composed (headless assemblies stay unaffected).
 * @param ctx - Cordis context.
 */
export function apply(ctx) {
    ctx.inject(['sessionProjections'], (projectionCtx) => {
        projectionCtx.sessionProjections.register({
            key: 'skillUsage',
            stateSchema: skillUsageUnitStateSchema,
            init: emptySkillUsageState,
            apply: applySkillUsage,
            wire: {
                viewSchema: skillUsageProjectionSchema,
                view: (state) => ({ active: state.active, history: state.history }),
            },
            stateVersion: 1,
        });
    });
}
//# sourceMappingURL=index.js.map