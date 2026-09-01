/**
 * DSH skill-usage plugin — browser half: registers the `conversation.composer.dock`
 * entry that displays the currently active skill via the `skillUsage` session
 * projection.
 *
 * @module dsh-skill-usage/client
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
import { type SkillKey } from './locales.ts';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** The skill usage dock's copy. */
        'skill-usage': SkillKey;
    }
}
export declare const inject: string[];
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map