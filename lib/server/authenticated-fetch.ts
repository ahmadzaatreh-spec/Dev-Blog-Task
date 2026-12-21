import "server-only";

import { API_ORIGIN } from "./config";
import { getSession } from "./session";

export async function authenticatedFetch(
  url: string,
  init?: RequestInit
): Promise<Response> {
  const target = new URL(url);

  if (
    target.origin !== API_ORIGIN ||
    target.username ||
    target.password
  ) {
    throw new Error("Unauthorized API destination.");
  }

  const token = await getSession();

  const headers = new Headers(init?.headers);

  headers.delete("Authorization");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(target.href, {
    ...init,
    headers,
    cache: "no-store",
    redirect: "error",
    signal: init?.signal ?? AbortSignal.timeout(10000),
  });
}