import { lazy, Suspense } from "react";
import { Lesson } from "./Lessons";
import { scoped, account, provider } from "./account.ts";
import { Welcome, SubjectIcon } from "./Welcome";
import { Mocks } from "./mocks/Mocks";
import { Revision } from "./Revision";
import { Planner } from "./Planner";
import { Trends } from "./Trends";
import {
  changed,
  connected,
  edited,
  status,
  subscribe,
  watchSync,
} from "./sync";
import { merge } from "./merge";
import { createRoot } from "react-dom/client";
import { useState, useEffect, useSyncExternalStore } from "react";
import {
  Target,
  ScanSearch,
  ClipboardList,
  LayoutDashboard,
  CalendarDays,
  ChartColumnDecreasing,
  BookOpen,
  PlayCircle,
  CircleX,
  NotebookText,
  ChartNoAxesCombined,
  House,
  Moon,
  Contrast,
  Sun,
  ChevronRight,
  PanelLeft,
  Menu,
  X,
  CloudCheck,
  UserRound,
  ArrowUpDown,
  Layers,
  ChevronDown,
  Check,
} from "lucide-react";
import { Home, Notes, Analytics, Audit, Backup } from "./Pages";
import { SidebarButton } from "./SidebarButton";
import { Practice, Wrong } from "./Practice";
import { bank, subject } from "./common";
import { subjects } from "./content";
import { restore, stats, type Progress } from "./model";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/outfit";
import "katex/dist/katex.min.css";
import "./style.css";

const explicitSubject =
  new URLSearchParams(location.search).get("subject") === subject.id;
const Expected = lazy(() => import("./expected/Expected"));
const sharedPages = [
  "expected",
  "planner",
  "revision",
  "mocks",
  "trends",
  "analytics",
];
const key = scoped(subject.id);
const empty: Progress = {
  version: 1,
  subject: subject.id,
  history: [],
  mastered: [],
  positions: {},
};
let initial = empty,
  warning = "";
try {
  const raw = localStorage.getItem(key);
  if (raw) initial = restore(raw, bank, subject.id);
} catch {
  warning =
    "Local progress could not be read. Import a valid backup to restore saving.";
}
const links = [
  ["overview", "Overview", LayoutDashboard],
  ["planner", "Study planner", CalendarDays],
  ["expected", "Expected 30", Target],
  ["revision", "Adaptive revision", ScanSearch],
  ["mocks", "Mock tests", ClipboardList],
  ["chapters", "Chapters", BookOpen],
  ["practice", "Practice", PlayCircle],
  ["wrong", "Wrong answers", CircleX],
  ["notes", "Revision notes", NotebookText],
  ["trends", "Exam trends", ChartColumnDecreasing],
  ["analytics", "Analytics", ChartNoAxesCombined],
  ["audit", "Question bank", Layers],
  ["backup", "Backup & restore", ArrowUpDown],
] as const;
const sidebarKey = "gatefold:sidebar-hidden";
function App() {
  const syncStatus = useSyncExternalStore(subscribe, status);
  const saveLabel = syncStatus.label;
  type Theme = "light" | "dark" | "contrast";
  const root = document.documentElement;
  const [mode, setMode] = useState<Theme>(
    root.hasAttribute("data-high-contrast")
      ? "contrast"
      : root.dataset.theme === "dark"
        ? "dark"
        : "light",
  );
  const dark = mode !== "light";
  function theme(value: Theme, persist = true) {
    root.dataset.theme = value === "light" ? "light" : "dark";
    root.toggleAttribute("data-high-contrast", value === "contrast");
    setMode(value);
    if (!persist) return;
    try {
      localStorage.setItem("gatefold:theme", value);
    } catch {
      /* Theme remains active in this tab. */
    }
  }
  const [p, set] = useState(initial),
    [error, warn] = useState(warning),
    [hash, navigate] = useState(location.hash),
    [drawer, setDrawer] = useState(false),
    [hidden, setHidden] = useState(() => {
      try {
        return localStorage.getItem(sidebarKey) === "true";
      } catch {
        return false;
      }
    }),
    [chooser, choose] = useState(false);
  const [compact, setCompact] = useState(
    () => matchMedia("(max-width: 980px)").matches,
  );
  function sidebar(next: boolean) {
    setHidden(next);
    try {
      localStorage.setItem(sidebarKey, String(next));
    } catch {
      /* Keep the preference for this page. */
    }
  }
  function closeMenu() {
    setDrawer(false);
    choose(false);
  }
  useEffect(() => {
    const media = matchMedia("(max-width: 980px)");
    function resize() {
      closeMenu();
      setCompact(media.matches);
    }
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  useEffect(() => {
    if (compact && drawer) {
      document.getElementById("close-menu")?.focus({ preventScroll: true });
    }
  }, [compact, drawer]);
  const [page, arg, target, currentId] = hash.slice(1).split("/");
  useEffect(() => {
    function change() {
      navigate(location.hash);
      setDrawer(false);
      choose(false);
      window.scrollTo(0, 0);
    }
    function sync(e: StorageEvent) {
      if (e.key === sidebarKey) setHidden(e.newValue === "true");
      if (e.key === "gatefold:theme")
        theme(
          e.newValue === "contrast" || e.newValue === "dark"
            ? e.newValue
            : "light",
          false,
        );
      if (e.key === key && e.newValue) {
        try {
          set(restore(e.newValue, bank, subject.id));
        } catch {
          warn("A change from another tab could not be loaded.");
        }
      }
    }
    function receive(event: Event) {
      const value = (event as CustomEvent<Progress>).detail;
      if (value.subject === subject.id && !warning) set(value);
    }
    window.addEventListener(changed, receive);
    const stop = watchSync();
    window.addEventListener("storage", sync);
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !document.querySelector(".focus-study")) {
        if (!matchMedia("(max-width: 980px)").matches) sidebar(false);
        setDrawer(false);
        choose(false);
      }
    }
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", escape);
    return () => {
      stop();
      window.removeEventListener(changed, receive);
      window.removeEventListener("storage", sync);
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  function save(next: Progress) {
    if (warning && page !== "backup") return set(next);
    try {
      if (connected() && !warning) {
        const current = localStorage.getItem(key);
        if (current) next = merge(restore(current, bank, subject.id), next);
      }
      localStorage.setItem(key, JSON.stringify(next));
      set(next);
      edited();
      warning = "";
      warn("");
    } catch {
      set(next);
      warning = "Changes are in memory only. Export a backup before leaving.";
      warn(warning);
    }
  }
  const props = { p, save };
  const welcome = page === "home" || (!page && !explicitSubject);
  const globalPage =
    welcome || (!explicitSubject && sharedPages.includes(page));
  const current = welcome
    ? "home"
    : page === "quick"
      ? "notes"
      : page || "overview";
  const wrong = stats(bank, p.history).wrong;
  const item = ([id, title, Icon]: (typeof links)[number]) => (
    <a
      key={id}
      className={current === id ? "active" : ""}
      aria-current={current === id ? "page" : undefined}
      href={"#" + id}
      onClick={closeMenu}
    >
      <Icon />
      {title}
      {id === "wrong" && wrong > 0 && <span className="count">{wrong}</span>}
    </a>
  );
  return (
    <div className={"shell " + ((compact ? drawer : hidden) ? "toggled" : "")}>
      {drawer && (
        <button
          className="shade"
          aria-label="Close navigation"
          onClick={closeMenu}
        />
      )}
      <aside id="navigation">
        {compact && (
          <button id="close-menu" aria-label="Close menu" onClick={closeMenu}>
            <X size={20} />
          </button>
        )}
        <a href="/" className="brand" onClick={closeMenu}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
            <path d="M17 2 2 10v16l15 8v-6L7 23V13l10-5zM19 2l15 8v6l-15-8zM19 12l15 8v6l-10 5.5v-6l4-2.3-9-5zM10 15l7-3v6l-7 3zM19 21l3 1.5v10L19 34z" />
          </svg>
          Gatefold
        </a>
        <button
          className="subject"
          onClick={() => choose(!chooser)}
          aria-expanded={chooser}
        >
          <span className="db">
            {globalPage ? <Layers /> : <SubjectIcon id={subject.id} />}
          </span>
          <span>
            <b>{globalPage ? "All subjects" : subject.name}</b>
            <small>GATE CSE 2027</small>
          </span>
          <ChevronDown size={17} />
        </button>
        {chooser && (
          <div className="choose panel">
            {subjects.map((s) => (
              <a key={s.id} href={"?subject=" + s.id} className="split">
                {s.name}
                {!globalPage && s === subject && <Check size={16} />}
              </a>
            ))}
            <small>Available subjects</small>
          </div>
        )}
        <nav>
          <a
            href="/"
            className={welcome ? "active" : ""}
            aria-current={welcome ? "page" : undefined}
            onClick={closeMenu}
          >
            <House />
            Home
          </a>
          {links
            .slice(0, 11)
            .filter(([id]) => !globalPage || sharedPages.includes(id))
            .map(item)}
        </nav>
        <nav className="lower">
          {links
            .slice(11)
            .filter(
              ([id]) => !globalPage || id === "backup" || id === "analytics",
            )
            .map(item)}
        </nav>
      </aside>
      <div className="workspace" inert={compact && drawer}>
        <header>
          <div className="inline">
            <button
              className="icon"
              aria-label="Toggle navigation"
              aria-controls="navigation"
              aria-expanded={compact ? drawer : !hidden}
              onClick={() => (compact ? setDrawer(!drawer) : sidebar(!hidden))}
            >
              {compact ? <Menu size={22} /> : <PanelLeft size={19} />}
            </button>
            <div className="crumb">
              <span>GATE CSE 2027</span>
              <ChevronRight />
              {!globalPage && (
                <>
                  {page === "analytics" ? (
                    <span className="analytics-subject">{subject.name}</span>
                  ) : (
                    subject.name
                  )}
                  <ChevronRight />
                </>
              )}
              <b>
                {welcome
                  ? "Home"
                  : page === "quick"
                    ? "Quick revision"
                    : page === "lesson"
                      ? "Daily slides"
                      : (links.find((t) => t[0] === current)?.[1] ??
                        "Overview")}
              </b>
            </div>
          </div>
          <div className="headerTools">
            {provider && (
              <a
                className="account-link inline"
                href="#backup"
                title={account?.username ?? "Sign in"}
                aria-label={account ? "Account " + account.username : "Sign in"}
              >
                <UserRound size={18} />
                <span>{account ? account.username : "Sign in"}</span>
              </a>
            )}
            <a
              title={syncStatus.detail || saveLabel}
              href="#backup"
              className="saved"
              aria-label={error ? "Save issue" : saveLabel}
            >
              <CloudCheck size={18} />
              <span>{error ? "Save issue" : saveLabel}</span>
            </a>
            <button
              className="theme-control contrast-button"
              aria-label="High contrast dark mode"
              title="High contrast dark mode"
              aria-pressed={mode === "contrast"}
              onClick={() => theme(mode === "contrast" ? "dark" : "contrast")}
            >
              <Contrast size={19} />
            </button>
            <button
              className="themeButton theme-control"
              aria-label="Dark mode"
              aria-pressed={dark}
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => theme(dark ? "light" : "dark")}
            >
              {dark ? <Sun size={19} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <main>
          {error && <p role="alert">{error}</p>}
          {welcome ? (
            <Welcome p={p} />
          ) : page === "expected" ? (
            <Suspense fallback={<p>Loading practice…</p>}>
              <Expected
                key={hash}
                {...props}
                group={Number(arg)}
                id={target}
                origin={
                  arg === "planner" || arg === "revision" ? arg : undefined
                }
                currentId={currentId}
              />
            </Suspense>
          ) : page === "lesson" ? (
            <Lesson key={hash} ids={arg ?? ""} {...props} />
          ) : page === "practice" ? (
            <Practice
              sidebarToggle={
                !compact && (
                  <SidebarButton
                    hidden={hidden}
                    onClick={() => sidebar(!hidden)}
                  />
                )
              }
              {...props}
              target={target}
              mode={arg || "mixed"}
              key={hash}
            />
          ) : page === "wrong" ? (
            <Wrong {...props} />
          ) : page === "mocks" ? (
            <Mocks arg={arg} />
          ) : page === "revision" ? (
            <Revision
              p={p}
              planner={target === "planner"}
              anchor={arg}
              key={hash}
            />
          ) : page === "planner" ? (
            <Planner p={p} />
          ) : page === "trends" ? (
            <Trends />
          ) : page === "analytics" ? (
            <Analytics p={p} all={!explicitSubject} />
          ) : page === "audit" ? (
            <Audit study={arg} />
          ) : page === "backup" ? (
            <Backup {...props} />
          ) : ["notes", "quick", "chapters"].includes(page) ? (
            <Notes
              key={hash}
              p={p}
              c={Number(arg)}
              chapter={page === "chapters"}
              quick={page === "quick"}
            />
          ) : (
            <Home p={p} />
          )}
        </main>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/sw.js")
    .catch(() =>
      console.warn("Offline cache unavailable. Keep the local server running."),
    );
}
