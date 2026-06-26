const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

async function req<T>(method: string, path: string, body?: unknown): Promise<T> {
  const opts: RequestInit = { method, headers: { "Content-Type": "application/json", Accept: "application/json" } };
  if (body && method !== "GET") opts.body = JSON.stringify(body);
  const res = await fetch(`${BASE}${path}`, opts);
  if (res.status === 204) return null as T;
  const json = await res.json();
  if (!res.ok) throw new Error(json.errors?.join(", ") || json.error || "Terjadi kesalahan");
  return json as T;
}

export const api = {
  get: <T>(p: string) => req<T>("GET", p),
  post: <T>(p: string, b: unknown) => req<T>("POST", p, b),
  put: <T>(p: string, b: unknown) => req<T>("PUT", p, b),
  delete: <T>(p: string) => req<T>("DELETE", p),
};
