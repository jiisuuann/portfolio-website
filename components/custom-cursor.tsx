"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setPortalTarget(document.body);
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
      if (event.key === "Escape") setEnabled(false);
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
  return portalTarget
    ? createPortal(
        <div className="cursor-layer" aria-hidden="true">
          <div ref={dot} className="custom-cursor" />
        </div>,
        portalTarget,
      )
    : null;
}
