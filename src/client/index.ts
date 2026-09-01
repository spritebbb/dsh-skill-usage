/**
 * DSH skill-usage plugin — browser half: registers the `sidebar.footer.action`
 * entry that shows the skills used in the current session and lets the user
 * enable one or several skills at once. The current-session projection is read
 * through the global `useSessions` seat (host folds the `skillUsage` projection
 * into list rows), and enabling sends a `/name …` prompt so the host's
 * tool-skill boundary injects the skill bodies for the whole conversation.
 *
 * @module dsh-skill-usage/client
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { SkillSidebar } from './SkillSidebar.tsx'
import { en, NS, zh, type SkillKey } from './locales.ts'

/** One wire skill-catalog row (mirror of the host SkillEntry face). */
export interface SkillRow {
  /** Kebab-case identifier referenced as `/name` in a prompt. */
  readonly name: string
  /** Short routing description. */
  readonly description: string
  /** False marks a user-only skill: absent from the model catalog. */
  readonly modelInvocable: boolean
}

/** The connection service face this plugin reads (skills list RPC). */
export interface ConnectionLike {
  readonly api: {
    readonly skills: {
      list(request: { sessionId: string }): Promise<{
        readonly result:
          | { readonly ok: true; readonly value: { readonly skills: readonly SkillRow[] } }
          | { readonly ok: false; readonly error: { readonly code: string; readonly message: string } }
      }>
    }
  }
}

/** Injected callbacks the sidebar entry receives (the register inject face). */
export interface SkillSidebarInjected {
  /** Fetch the user-invocable skill catalog for one session's project. */
  listSkills: (sessionId: string) => Promise<readonly SkillRow[]>
  /**
   * Enable one or several skills in one prompt: the selected names ship as a
   * `/name …` user message, and the host pre-step injects each skill body, so
   * they stay available for the rest of the conversation.
   */
  enableSkills: (sessionId: string, names: readonly string[]) => Promise<void>
}

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface SlotMap {
    /**
     * The sidebar foot action seat (declared by ui-sidebar's SidebarRoot; this
     * plugin only registers into it). Owner share: the column's wide flag.
     */
    'sidebar.footer.action': { kind: 'list'; scope: 'root'; owner: { wide: boolean } }
  }
  interface LocaleNamespaceMap {
    /** The skill usage sidebar's copy. */
    'skill-usage': SkillKey
  }
}

/** Required services: the slot system, the locale seat, the wire handle, sessions. */
export const inject = ['slots', 'locale', 'connection', 'sessions']

export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-skill-usage: dictionaries')

  const connection = ctx.get('connection') as unknown as ConnectionLike
  const sessions = ctx.get('sessions') as ClientContext['sessions']

  const injected = (): SkillSidebarInjected => ({
    listSkills: async (sessionId) => {
      const { result } = await connection.api.skills.list({ sessionId })
      if (!result.ok) throw new Error(`skill.list failed: ${result.error.code}: ${result.error.message}`)
      return result.value.skills
    },
    enableSkills: async (sessionId, names) => {
      if (names.length === 0) return
      const session = sessions.binding(sessionId as never)?.session
      if (session === undefined) return
      const text = names.map(name => `/${name}`).join(' ')
      await session.prompt([{ type: 'text', text }], 'queue')
    },
  })

  ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register(
    { name: 'sidebar.footer.action', id: 'skill-usage', order: 1, locale: NS, inject: injected },
    SkillSidebar,
  ))
}
