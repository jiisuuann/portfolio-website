"use client";
import { GoogleAnalytics } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { measurementId, track } from "@/lib/analytics";

export function Analytics() {
  const pathname = usePathname();
  const lastView = useRef<string | null>(null);
  const [consent, setConsent] = useState<string | null>(null);
  const [preferences, setPreferences] = useState(false);
  useEffect(() => {
    try { setConsent(localStorage.getItem("portfolio-analytics-consent")); } catch { /* Default denied. */ }
  }, []);
  function choose(value: string) {
    try { localStorage.setItem("portfolio-analytics-consent", value); } catch { return; }
    // Disable an already-loaded tag immediately on withdrawal.
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = value !== "granted";
    setConsent(value); setPreferences(false);
  }
  useEffect(() => {
    if (!measurementId || consent !== "granted") return;
    const name = document.querySelector("h1")?.textContent ?? "";
    const detail = /^\/(projects|work)\/([^/]+)$/.exec(pathname);
    const project = (id: string, title: string) => ({ project_id: id, project_name: title });
    if (detail && lastView.current !== pathname) { track("project_view", project(detail[2], name)); }
    lastView.current = pathname;
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      if (document.visibilityState !== "visible") return;
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5 || seen.has(entry.target)) continue;
        seen.add(entry.target);
        const element = entry.target;
        if (element instanceof HTMLAnchorElement) {
          const id = element.pathname.split("/").pop() ?? "";
          track("project_impression", project(id, element.querySelector("h2,h3")?.textContent ?? ""));
        } else {
          track("gallery_interaction", { ...project(detail?.[2] ?? "", name), interaction_type: "view", page_number: element.getAttribute("data-source-page") ?? "" });
        }
      }
    }, { threshold: 0.5 });
    const targets = document.querySelectorAll(".project-link, .work-row, .portfolio-pages img");
    targets.forEach(element => observer.observe(element));
    const visibility = () => { if (document.visibilityState === "visible") targets.forEach(e => { if (!seen.has(e)) { observer.unobserve(e); observer.observe(e); } }); };
    function click(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const card = target.closest<HTMLAnchorElement>(".project-link, .work-row");
      if (card) track("project_click", { ...project(card.pathname.split("/").pop() ?? "", card.querySelector("h2,h3")?.textContent ?? ""), destination: card.pathname });
      const tab = target.closest<HTMLAnchorElement>(".main-nav a");
      if (tab) track("tab_switch", { tab_name: tab.textContent ?? "", destination: tab.pathname });
      if (target.closest(".email-button, .contact-copy, .contact-address, .site-footer a")) track("contact_click", { destination: "email", interaction_type: target.closest("button") ? "copy" : "mailto" });
      const social = target.closest<HTMLAnchorElement>(".social-links a");
      if (social) track("social_click", { destination: social.hostname });
      if (target.closest(".resume-section a[download]")) track("resume_download", { destination: "public_resume" });
      const image = target.closest(".portfolio-pages img");
      if (image) track("gallery_interaction", { ...project(detail?.[2] ?? "", name), interaction_type: "click", page_number: image.getAttribute("data-source-page") ?? "" });
    }
    document.addEventListener("click", click);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); document.removeEventListener("click", click); document.removeEventListener("visibilitychange", visibility); };
  }, [pathname, consent]);
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return null;
  return <>
    {consent === "granted" && <GoogleAnalytics gaId={measurementId} />}
    <aside aria-label="Analytics preferences" style={{position:"fixed",bottom:16,right:16,zIndex:100,background:"var(--background)",padding:12,border:"1px solid var(--rule)",maxWidth:"calc(100vw - 32px)"}}>
      {consent === null || preferences ? <>
        <p>Allow anonymous usage analytics?</p>
        <button onClick={() => choose("granted")} style={{padding:8}}>Accept</button>
        <button onClick={() => choose("denied")} style={{padding:8}}>Decline</button>
      </> : <button onClick={() => setPreferences(true)}>Analytics preferences</button>}
    </aside>
  </>;
}
