import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import type { SkillUsageProjection } from '../types.ts';
/** Presentational props of the chip: the projected value plus the skill locale seat. */
export interface SkillUsageChipProps extends PropsLocale<'skill-usage'> {
    /** Live projection value; undefined = host capability absent. */
    usage: SkillUsageProjection | undefined;
}
/**
 * Render the active skill chip, or nothing while no skill has been used or the
 * projection capability is absent.
 * @param props - the projected value plus the skill locale seat.
 * @returns the centered skill chip.
 */
export declare function SkillUsageChip({ usage, t }: SkillUsageChipProps): import("react").JSX.Element | null;
/** Full props of the composer-dock entry: session standard kit + the skill locale seat. */
export type SkillUsageDockProps = PropsRuntime<'conversation.composer.dock'> & PropsLocale<'skill-usage'>;
/**
 * Dock adapter: reads the host-computed `skillUsage` projection and renders the
 * presentational chip.
 * @param props - the session standard kit plus the skill locale seat.
 * @returns the centered skill chip.
 */
export declare function SkillUsageDock({ useProjection, t }: SkillUsageDockProps): import("react").JSX.Element;
//# sourceMappingURL=SkillUsageDock.d.ts.map