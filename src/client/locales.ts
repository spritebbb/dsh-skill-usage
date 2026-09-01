/** `skill-usage` namespace dictionaries for the skill usage sidebar. */

/** Dictionary namespace owned by this plugin. */
export const NS = 'skill-usage'

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'sidebar.button': '技能',
  'sidebar.tooltip': '技能 · {name}',
  'sidebar.tooltipEmpty': '技能',
  'panel.used': '本会话已使用',
  'panel.available': '可用技能',
  'panel.enable': '启用',
  'panel.enableCount': '启用 ({count})',
  'panel.noSkills': '无可用技能',
  'panel.noSession': '无当前会话',
  'panel.loading': '加载中…',
} satisfies Record<string, string>

/** The skill namespace key union. */
export type SkillKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'sidebar.button': 'Skills',
  'sidebar.tooltip': 'Skill · {name}',
  'sidebar.tooltipEmpty': 'Skills',
  'panel.used': 'Used this session',
  'panel.available': 'Available skills',
  'panel.enable': 'Enable',
  'panel.enableCount': 'Enable ({count})',
  'panel.noSkills': 'No skills available',
  'panel.noSession': 'No current session',
  'panel.loading': 'Loading…',
} satisfies Record<SkillKey, string>