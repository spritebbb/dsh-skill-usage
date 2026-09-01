import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import type { SkillSidebarInjected } from './index.ts';
/** Full props: the footer-action owner share + global standard kit + injected callbacks + locale. */
export type SkillSidebarProps = PropsRuntime<'sidebar.footer.action'> & SkillSidebarInjected & PropsLocale<'skill-usage'>;
/**
 * Render the sidebar footer skill trigger and its enable panel.
 * @param props - owner share, global standard kit, injected callbacks, locale.
 * @returns the skill trigger with the anchored enable menu.
 */
export declare function SkillSidebar({ wide, useSessions, listSkills, enableSkills, t }: SkillSidebarProps): import("react").JSX.Element;
//# sourceMappingURL=SkillSidebar.d.ts.map