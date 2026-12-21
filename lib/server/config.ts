import "server-only";

const configuredUrl =
  process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

const url = new URL(configuredUrl);

if (
  !["http:", "https:"].includes(url.protocol) ||
  url.username ||
  url.password ||
  url.search ||
  url.hash
) {
  throw new Error("Invalid API_BASE_URL configuration.");
}

export const API_BASE_URL = url.href.replace(/\/+$/, "");

export const API_ORIGIN = url.origin;