// Small helper for talking to the FastAPI backend in src/main.py.
// Set NEXT_PUBLIC_API_URL to point the UI at a different backend.
export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function apiFetch<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // Not JSON (for example FastAPI's plain "Internal Server Error").
  }

  if (!res.ok) {
    const detail =
      data && typeof data === "object" && "detail" in data
        ? String((data as { detail: unknown }).detail)
        : text || res.statusText;
    throw new Error(`${res.status} ${detail}`);
  }
  return data as T;
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

// For endpoints that should return a list. Throws a readable error instead of
// letting `.map` crash the page when the backend sends something else.
export async function apiFetchList<T>(path: string): Promise<T[]> {
  const data = await apiFetch<unknown>(path);
  if (!Array.isArray(data)) {
    const preview = JSON.stringify(data)?.slice(0, 120);
    throw new Error(`expected a list from ${path} but got: ${preview}`);
  }
  return data as T[];
}
