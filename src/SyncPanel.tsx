import { useState, useSyncExternalStore } from "react";
import { Cloud, RefreshCw } from "lucide-react";
import { subject } from "./common";
import {
  connect,
  connected,
  disconnect,
  original,
  status,
  subscribe,
  syncNow,
} from "./sync";

export function SyncPanel() {
  const state = useSyncExternalStore(subscribe, status);
  const [problem, report] = useState("");
  const copy = original(subject.id);
  return (
    <section className="panel pad notes sync">
      <h2 className="inline">
        <Cloud /> Device sync
      </h2>
      {connected() ? (
        <>
          <p role="status">
            <strong>{state.label}</strong> · {state.detail}
          </p>
          <p>
            Progress, exam session and daily target sync to your private GitHub
            repository. Your browser keeps a local copy for offline practice.
            Imported attempts merge with existing history.
          </p>
          <div className="actions">
            <button
              type="button"
              className="primary"
              onClick={() => void syncNow()}
              disabled={state.label === "Syncing…"}
            >
              <RefreshCw /> Sync now
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                disconnect();
                report("");
              }}
            >
              Disconnect this device
            </button>
          </div>
          <small>
            Disconnecting removes the token from this browser. Both copies of
            your progress stay intact.
          </small>
        </>
      ) : (
        <>
          <p>
            Connect each device once to combine attempts, mastery and resume
            points across all subjects. Your exam session and daily target sync
            too. Gatefold keeps a local copy before the first merge.
          </p>
          {!window.isSecureContext ? (
            <p>Open Gatefold over HTTPS to connect securely.</p>
          ) : (
            <details>
              <summary>Connect with GitHub</summary>
              <ol>
                <li>
                  Use the same GitHub account on both devices. Make sure it owns
                  a private repository named <b>gatefold-progress</b>.
                </li>
                <li>
                  <a
                    className="link"
                    target="_blank"
                    rel="noreferrer"
                    href="https://github.com/settings/personal-access-tokens/new?name=Gatefold%20sync&amp;contents=write"
                  >
                    Create a fine-grained token ↗
                  </a>
                  . Choose <b>Only select repositories</b> and select{" "}
                  <b>gatefold-progress</b> alone.
                </li>
                <li>
                  Under repository permissions give <b>Contents</b> read and
                  write access. Keep the default metadata permission. Generate
                  the token and paste it below.
                </li>
              </ol>
              <p>
                Use a trusted browser. The token is stored on this device in
                site storage. Scripts running on this site can read it. Keep it
                private. Your progress will be stored in the repository’s commit
                history.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const field = e.currentTarget.elements.namedItem(
                    "credential",
                  ) as HTMLInputElement;
                  const value = field.value.trim();
                  field.value = "";
                  report("");
                  try {
                    connect(value);
                  } catch {
                    report(
                      "Check that the token is fine-grained and this browser can save your existing progress.",
                    );
                  }
                }}
              >
                <label>
                  Fine-grained token
                  <input
                    type="password"
                    name="credential"
                    className="number"
                    required
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="github_pat_…"
                  />
                </label>
                <button className="primary">Connect and sync</button>
              </form>
              {problem && <p role="alert">{problem}</p>}
            </details>
          )}
        </>
      )}
      {copy && (
        <p>
          <a
            className="link"
            download={subject.id + "-before-sync-progress.json"}
            href={
              "data:application/json;charset=utf-8," +
              encodeURIComponent(JSON.stringify(copy))
            }
          >
            Download {subject.name} before first sync
          </a>
        </p>
      )}
    </section>
  );
}
