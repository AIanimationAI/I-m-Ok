export const languageCodes = ["en", "he", "ru", "ar", "fr"] as const;

export type LanguageCode = (typeof languageCodes)[number];

export const rtlLanguages = new Set(["ar", "he"]);
