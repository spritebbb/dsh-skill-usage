/** `skill-usage` namespace dictionaries for the skill usage dock. */

/** Dictionary namespace owned by this plugin. */
export const NS = 'skill-usage'

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'dock.active': '技能 · {name}',
  'dock.history': '本会话使用过：{list}',
} satisfies Record<string, string>

/** The skill namespace key union. */
export type SkillKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'dock.active': 'Skill · {name}',
  'dock.history': 'Used this session: {list}',
} satisfies Record<SkillKey, string>
