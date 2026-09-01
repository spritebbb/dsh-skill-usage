/**
 * SkillUsageDock: the composer-dock readout of the currently used skill.
 * Projection-mode surface — the live skill-usage value arrives through
 * `useProjection('skillUsage')` (seeded by the history tail page, updated by
 * session/projection frames), so this plugin owns no store, no refresh chain,
 * and no event listener. A chip shows the active skill name; when the session
 * has used more than one skill, a hover tooltip lists the full first-use
 * history.
 */
import { IconSkillOutline16, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
// Type-only: pulls the ui-conversation SlotMap merge (the composer.dock entry).
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
// Type-only: pulls the projection type face (the skillUsage key).
import type { SkillUsageProjection } from '../types.ts'

/** Presentational props of the chip: the projected value plus the skill locale seat. */
export interface SkillUsageChipProps extends PropsLocale<'skill-usage'> {
  /** Live projection value; undefined = host capability absent. */
  usage: SkillUsageProjection | undefined
}

/**
 * Render the active skill chip, or nothing while no skill has been used or the
 * projection capability is absent.
 * @param props - the projected value plus the skill locale seat.
 * @returns the centered skill chip.
 */
export function SkillUsageChip({ usage, t }: SkillUsageChipProps) {
  if (usage === undefined || usage.active === null) return null
  const label = t('dock.active', { name: usage.active })
  const historyLabel = usage.history.length > 1
    ? t('dock.history', { list: usage.history.join(' · ') })
    : label
  return (
    <Tooltip label={historyLabel} side="top" delayMs={500}>
      <div style={styles.dock} data-skill-usage>
        <IconSkillOutline16 size={12} />
        <span style={styles.label}>{label}</span>
      </div>
    </Tooltip>
  )
}

/** Full props of the composer-dock entry: session standard kit + the skill locale seat. */
export type SkillUsageDockProps = PropsRuntime<'conversation.composer.dock'> & PropsLocale<'skill-usage'>

/**
 * Dock adapter: reads the host-computed `skillUsage` projection and renders the
 * presentational chip.
 * @param props - the session standard kit plus the skill locale seat.
 * @returns the centered skill chip.
 */
export function SkillUsageDock({ useProjection, t }: SkillUsageDockProps) {
  return <SkillUsageChip usage={useProjection('skillUsage')} t={t} />
}

const styles: Record<string, React.CSSProperties> = {
  dock: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    margin: '0 auto',
    maxWidth: 'var(--dsh-chat-content-width)',
    width: '100%',
    boxSizing: 'border-box',
    padding: '4px calc(var(--dsh-composer-side-clearance) + 16px) 0px',
    fontSize: 12,
    lineHeight: '20px',
    color: 'var(--dsw-alias-label-tertiary)',
  },
  label: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
}
