/** `skill-usage` namespace dictionaries for the skill usage dock. */
/** Dictionary namespace owned by this plugin. */
export declare const NS = "skill-usage";
/** Simplified Chinese dictionary (the key-set source of truth). */
export declare const zh: {
    'dock.active': string;
    'dock.history': string;
};
/** The skill namespace key union. */
export type SkillKey = keyof typeof zh;
/** English dictionary, checked complete against the zh key set. */
export declare const en: {
    'dock.active': string;
    'dock.history': string;
};
//# sourceMappingURL=locales.d.ts.map