/**
 * Pure types of the skill-usage projection: the ONE home of the `skillUsage`
 * projection-key declaration, free of host-side value imports (cordis, etc.).
 *
 * @module dsh-skill-usage/types
 */
/**
 * Wire value of the `skillUsage` session projection. The active skill is the
 * most recently loaded (via `skill` tool call) or user-invoked (via `/name`
 * gesture) skill in the session. History lists every distinct skill used in
 * first-use order. Capability absence (tool-skill not composed) is the key's
 * absence, never a value.
 */
export interface SkillUsageProjection {
    /** Most recently loaded or user-invoked skill name, or null before any use. */
    active: string | null;
    /** Distinct skill names used in this session, in first-use order. */
    history: string[];
}
declare module '@deepseek-ai/dsh-session-projection/types' {
    interface SessionProjectionMap {
        /** Skill usage projection: the active skill plus session history. */
        skillUsage: SkillUsageProjection;
    }
}
//# sourceMappingURL=types.d.ts.map