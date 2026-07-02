// Stable per-browser session ID stored in localStorage.
// Every chat, graph, timeline, and recovery call uses this so refreshing
// the page doesn't reset the user's recovery journey.
//
// Falls back to "ssr" during server-side rendering.

const STORAGE_KEY = "doug_session_id";

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "ssr";

  let id = window.localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = `doug_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    window.localStorage.setItem(STORAGE_KEY, id);
    window.sessionStorage.setItem(`${STORAGE_KEY}_is_new`, "1");
    return id;
  }
  return id;
}

// Returns true exactly once per browser, the first time we see this session.
// Use to surface a "Welcome back" / "First time here" banner.
export function consumeIsNewSession(): boolean {
  if (typeof window === "undefined") return false;
  const flag = window.sessionStorage.getItem(`${STORAGE_KEY}_is_new`);
  if (flag === "1") {
    window.sessionStorage.removeItem(`${STORAGE_KEY}_is_new`);
    return true;
  }
  return false;
}

// For debug / "Forget everything" button
export function clearSessionId(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.sessionStorage.removeItem(`${STORAGE_KEY}_is_new`);
}
