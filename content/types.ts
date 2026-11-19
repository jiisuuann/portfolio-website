export type ProfileEntry = {
  organization: string;
  role: string;
  dates: string;
};
// Content stays in its source language until user-approved translations exist.
export type Locale = "en" | "ko";
export type LocalizedText = Partial<Record<Locale, string>>;
