/**
 * SkillSidebar: the sidebar-footer skill seat. Reads the current session's
 * `skillUsage` projection through the global `useSessions` standard hook (host
 * folds the projection into list rows), shows the used skills, and offers a
 * checkbox list of the session's available skills plus an Enable action that
 * ships the selected names as one `/name …` prompt (the host pre-step injects
 * every body, so they stay available for the whole conversation).
 */
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { IconSkillOutline16, Menu } from '@deepseek-ai/dsh-client-ui-primitives'
import type { MenuEntry } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { SessionListState } from '@deepseek-ai/dsh-client-runtime/client'
import type { SkillUsageProjection } from '../types.ts'
import type { SkillSidebarInjected, SkillRow } from './index.ts'

/** Full props: the footer-action owner share + global standard kit + injected callbacks + locale. */
export type SkillSidebarProps =
  PropsRuntime<'sidebar.footer.action'>
  & SkillSidebarInjected
  & PropsLocale<'skill-usage'>

/** Resolve the current session's skill-usage projection from the session list state. */
function skillUsageOf(list: SessionListState): SkillUsageProjection | undefined {
  if (list.current === undefined) return undefined
  return list.byId[list.current]?.projectionValues?.skillUsage
}

/** Enable-row pseudo id that cannot collide with a skill name. */
const ENABLE_ID = '\u0000enable'

/**
 * Render the sidebar footer skill trigger and its enable panel.
 * @param props - owner share, global standard kit, injected callbacks, locale.
 * @returns the skill trigger with the anchored enable menu.
 */
export function SkillSidebar({ wide, useSessions, listSkills, enableSkills, t }: SkillSidebarProps) {
  const list = useSessions(s => s)
  const usage = skillUsageOf(list)
  const current = list.current

  const [open, setOpen] = useState(false)
  const [rows, setRows] = useState<readonly SkillRow[]>([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<readonly string[]>([])

  // Load the session's available skill catalog while the panel is open.
  useEffect(() => {
    if (!open || current === undefined) return
    let cancelled = false
    setLoading(true)
    listSkills(current).then((skills) => {
      if (cancelled) return
      setRows(skills)
      setLoading(false)
    }, () => {
      if (cancelled) return
      setRows([])
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [open, current, listSkills])

  const toggle = (name: string): void => {
    setSelected(prev => prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name])
  }

  const enable = async (): Promise<void> => {
    if (current === undefined || selected.length === 0) return
    await enableSkills(current, selected)
    setOpen(false)
    setSelected([])
  }

  const items: MenuEntry[] = []
  if (usage !== undefined && usage.history.length > 0) {
    items.push({ type: 'label', id: 'used-head', text: t('panel.used') })
    for (const name of usage.history) {
      items.push({ id: `used-${name}`, label: name, disabled: true })
    }
    items.push({ type: 'separator', id: 'used-sep' })
  }
  if (current === undefined) {
    items.push({ type: 'label', id: 'no-session', text: t('panel.noSession') })
  } else if (loading) {
    items.push({ type: 'label', id: 'loading', text: t('panel.loading') })
  } else if (rows.length === 0) {
    items.push({ type: 'label', id: 'no-skills', text: t('panel.noSkills') })
  } else {
    items.push({ type: 'label', id: 'available-head', text: t('panel.available') })
    for (const row of rows) {
      items.push({ id: row.name, label: row.name })
    }
  }
  const footer: MenuEntry[] = [{
    id: ENABLE_ID,
    label: t('panel.enableCount', { count: selected.length }),
    disabled: current === undefined || selected.length === 0,
  }]

  const onSelect = (id: string): void => {
    if (id === ENABLE_ID) { void enable(); return }
    if (id.startsWith('used-')) return
    toggle(id)
  }

  const activeName = usage?.active ?? null
  const triggerLabel = activeName ?? t('sidebar.button')

  return (
    <div style={wide ? styles.layer : styles.layerRail} data-skill-usage>
      <Menu
        open={open}
        portal
        side="top"
        items={items}
        footer={footer}
        selectedIds={selected}
        onSelect={onSelect}
        onClose={() => setOpen(false)}
        anchor={
          <button
            type="button"
            style={wide ? styles.badge : styles.badgeRail}
            aria-label={t('sidebar.tooltip', { name: triggerLabel })}
            aria-expanded={open}
            title={triggerLabel}
            onClick={() => setOpen(value => !value)}
          >
            <IconSkillOutline16 size={wide ? 16 : 18} />
            {wide && <span style={styles.label}>{triggerLabel}</span>}
          </button>
        }
      />
    </div>
  )
}

const styles: Record<string, CSSProperties> = {
  layer: {
    position: 'relative',
    flex: 'none',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    height: 42,
    margin: '8px 0 0',
  },
  layerRail: {
    position: 'relative',
    flex: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    margin: 0,
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    width: 'calc(100% + 4px)',
    height: 42,
    margin: '0 -2px',
    padding: '0 10px 0 8px',
    border: 'none',
    borderRadius: 12,
    background: 'transparent',
    color: 'var(--dsw-alias-label-primary)',
    fontFamily: 'inherit',
    fontSize: 14,
    cursor: 'pointer',
    overflow: 'hidden',
  },
  badgeRail: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    padding: 0,
    border: 'none',
    borderRadius: '50%',
    background: 'transparent',
    color: 'var(--dsw-alias-label-primary)',
    fontFamily: 'inherit',
    cursor: 'pointer',
  },
  label: {
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
}
