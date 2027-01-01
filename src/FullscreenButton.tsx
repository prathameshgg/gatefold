import { useLayoutEffect, useRef, useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import "./fullscreen.css";

// Keep the question mounted so switching modes never resets draft answers.
export function FullscreenButton() {
  const [active, setActive] = useState(false);
  const requested = useRef(false);
  function leave() {
    requested.current = false;
    if (document.fullscreenElement === document.documentElement) {
      void document.exitFullscreen().catch(() => {});
    }
  }
  useLayoutEffect(() => {
    if (!active) return;
    document.body.classList.add("solving");
    const change = () => {
      if (requested.current && !document.fullscreenElement) setActive(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(false);
    };
    document.addEventListener("fullscreenchange", change);
    document.addEventListener("keydown", escape);
    return () => {
      document.body.classList.remove("solving");
      document.removeEventListener("fullscreenchange", change);
      document.removeEventListener("keydown", escape);
      if (requested.current) leave();
    };
  }, [active]);
  async function toggle() {
    setActive(!active);
    if (active || !document.fullscreenEnabled || document.fullscreenElement)
      return;
    requested.current = true;
    try {
      await document.documentElement.requestFullscreen();
      if (!requested.current) leave();
    } catch {
      // Embedded and mobile browsers can restrict fullscreen. Keep the app-only mode.
      requested.current = false;
    }
  }
  const label = active ? "Exit full screen" : "Full screen";
  return (
    <button
      type="button"
      className="screen-toggle"
      aria-label={label}
      title={active ? "Exit full screen (Esc)" : label}
      onClick={toggle}
    >
      {active ? <Minimize size={18} /> : <Maximize size={18} />}
      <span>{label}</span>
    </button>
  );
}
