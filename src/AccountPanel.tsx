import { useState, useSyncExternalStore } from "react";
import { UserRound } from "lucide-react";
import { account, provider } from "./account";
import { importGuest, status, subscribe, syncNow } from "./sync";
import { studyHistory, practiceCounts } from "./studyHistory";
import type { Progress } from "./model";

export function AccountPanel({ p }: { p: Progress }) {
  const [message, report] = useState("");
  const [busy, setBusy] = useState(false);
  const [signup, create] = useState(false);
  const state = useSyncExternalStore(subscribe, status);
  const { data, errors } = studyHistory(p);
  const { solved, attempted } = practiceCounts(data);
  const auth = provider?.auth;
  async function submit(action: () => Promise<void>) {
    setBusy(true);
    report("");
    try {
      await action();
    } catch {
      report(
        "Could not complete that action. Check your connection and browser storage.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="panel pad notes account">
      <h2 className="inline">
        <UserRound /> {account?.username ?? "Guest progress"}
      </h2>
      <p>
        <strong>{solved} solved</strong> · {attempted} attempted across all
        subjects. Each PYQ counts once, using your latest answer.
      </p>
      {errors.length > 0 && (
        <p role="alert">
          Could not include all saved progress for {errors.join(", ")}.
        </p>
      )}
      {auth &&
        (account ? (
          <>
            <p role="status">
              <strong>{state.label}</strong> · {state.detail}
            </p>
            <p>
              Practice history and planner settings sync across devices. Mocks
              stay on this device. Signing out keeps an offline copy in this
              browser. Use a trusted device.
            </p>
            <div className="actions">
              <button
                className="primary"
                disabled={busy || state.label === "Syncing…"}
                onClick={() => void syncNow()}
              >
                Sync now
              </button>
              <button
                className="secondary"
                disabled={busy}
                onClick={() =>
                  void submit(async () => {
                    if (
                      confirm(
                        "Merge this browser’s guest practice and planner settings into " +
                          account?.username +
                          "? Only continue if all guest answers are yours. The guest copy stays on this device.",
                      )
                    ) {
                      importGuest();
                      report(
                        "Guest practice and planner settings merged. Your account will sync automatically.",
                      );
                    }
                  })
                }
              >
                Import guest progress
              </button>
              <button
                className="secondary"
                disabled={busy}
                onClick={() =>
                  void submit(async () => {
                    const { error } = await auth.signOut({ scope: "local" });
                    if (error)
                      report("Sign-out failed. Reconnect and try again.");
                  })
                }
              >
                Sign out
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              Sign in to sync practice and planner settings across devices.
              Guest answers stay separate unless you import them. Use a trusted
              browser for offline access.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                const username = String(form.get("username"))
                  .trim()
                  .toLowerCase();
                const password = String(form.get("password"));
                if (new TextEncoder().encode(password).length > 72)
                  return report("Password must fit within 72 bytes.");
                void submit(async () => {
                  if (signup) {
                    const { error } = await provider!.functions.invoke(
                      "register",
                      { body: { username, password } },
                    );
                    if (error) {
                      return report(
                        error.context?.status === 409
                          ? "That username is unavailable. Try another."
                          : error.context?.status === 429
                            ? "Registration is busy. Try again in a minute."
                            : "Could not create the account. Check your details and try again.",
                      );
                    }
                  }
                  const { error } = await auth.signInWithPassword({
                    email: username + "@users.gatefold.invalid",
                    password,
                  });
                  if (error)
                    report(
                      signup
                        ? "Account created. Sign in with your new username and password."
                        : "Sign-in failed. Check your username and password.",
                    );
                });
              }}
            >
              <label>
                Username
                <input
                  name="username"
                  className="number"
                  type="text"
                  pattern="[a-zA-Z0-9_]{3,24}"
                  maxLength={24}
                  title="3–24 letters, digits or underscores"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  autoComplete="username"
                />
              </label>
              <label>
                Password
                <input
                  name="password"
                  className="number"
                  type="password"
                  minLength={signup ? 10 : 1}
                  placeholder={signup ? "At least 10 characters" : undefined}
                  required
                  autoComplete={signup ? "new-password" : "current-password"}
                />
              </label>
              {signup && (
                <small>
                  Use 3–24 letters, numbers or underscores. Usernames ignore
                  case. Save your password securely. There’s no email recovery.
                </small>
              )}
              <div className="actions">
                <button className="primary" disabled={busy}>
                  {signup ? "Create account" : "Sign in"}
                </button>
                <button
                  type="button"
                  className="link"
                  disabled={busy}
                  onClick={() => {
                    create(!signup);
                    report("");
                  }}
                >
                  {signup ? "Back to sign in" : "Create account"}
                </button>
              </div>
            </form>
          </>
        ))}
      {message && <p role="status">{message}</p>}
    </section>
  );
}
