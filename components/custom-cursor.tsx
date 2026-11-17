"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem("portfolio-native-cursor") === "true")
        setEnabled(false);
    } catch {
      /* Native fallback still works. */
    }
  }, []);
  useEffect(() => {
    const query = matchMedia(
      "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    const hide = () => {
      delete document.documentElement.dataset.customCursor;
      if (dot.current) dot.current.style.opacity = "0";
    };
    function move(event: PointerEvent) {
      if (
        !enabled ||
        !query.matches ||
        event.pointerType !== "mouse" ||
        !dot.current
      )
        return hide();
      document.documentElement.dataset.customCursor = "true";
      dot.current.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      dot.current.style.opacity = "1";
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Tab" || event.key === "Escape") hide();
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("keydown", key);
    query.addEventListener("change", hide);
    if (!enabled) hide();
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("keydown", key);
      query.removeEventListener("change", hide);
    };
  }, [enabled]);
  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem("portfolio-native-cursor", String(!next));
    } catch {
      /* Preference remains usable for this visit. */
    }
  }
  return (
    <>
      <div ref={dot} className="custom-cursor" aria-hidden="true" />
      <button
        type="button"
        className="cursor-toggle"
        onClick={toggle}
        aria-pressed={!enabled}
      >
        Standard cursor <span aria-hidden="true">{enabled ? "○" : "●"}</span>
      </button>
    </>
  );
}
