"use client";
import { sendGAEvent } from "@next/third-parties/google";
export const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export type AnalyticsEvent = "project_impression" | "project_click" | "project_view" | "tab_switch" | "gallery_interaction" | "resume_download" | "contact_click" | "social_click";
export function track(event: AnalyticsEvent, parameters: Record<string, string | number> = {}) {
  if (!measurementId || typeof window === "undefined") return;
  try {
    if (localStorage.getItem("portfolio-analytics-consent") !== "granted") return;
    const globals = window as unknown as { dataLayer?: unknown[] };
    globals.dataLayer ??= [];
    sendGAEvent("event", event, parameters);
  } catch { /* Analytics must never prevent navigation. */ }
}
