import { createClient } from "@supabase/supabase-js";

const url = import.meta.env?.VITE_SUPABASE_URL;
const key = import.meta.env?.VITE_SUPABASE_ANON_KEY;
const storageKey = "gatefold:auth";
export const provider =
  url && key
    ? createClient(url, key, {
        auth: { storageKey, detectSessionInUrl: false },
      })
    : null;

// Pin each document to one offline cache. Only the server authorizes cloud access.
function cachedUser(): { id: string; username: string } | undefined {
  if (!provider) return;
  try {
    const user = JSON.parse(localStorage.getItem(storageKey) ?? "null")?.user;
    if (typeof user?.id === "string" && typeof user.email === "string")
      return { id: user.id, username: user.email.split("@")[0] };
  } catch {
    /* Guest mode also works without storage. */
  }
}
export const account = cachedUser();
export const scoped = (name: string) =>
  account ? "gatefold:user:" + account.id + ":" + name : "gatefold:" + name;
if (provider) {
  const check = () => {
    if (cachedUser()?.id !== account?.id) location.reload();
  };
  provider.auth.onAuthStateChange(() => check());
  window.addEventListener("pageshow", check);
  window.addEventListener("storage", (e) => {
    if (e.key === storageKey || e.key === null) check();
  });
}
