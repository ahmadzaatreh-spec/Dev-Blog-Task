import "server-only";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public retryAfter?: number
  ) {
    super(message);
    this.name = new.target.name;
  }
}

type ApiErrorConstructor = new (
  status: number,
  message: string,
  retryAfter?: number
) => ApiError;

export async function ensureApiSuccess(
  response: Response,
  ErrorClass: ApiErrorConstructor = ApiError,
  fallback = "API request failed."
): Promise<void> {
  if (response.ok) {
    return;
  }

  const data = await response.json().catch(() => null);

  const retryHeader = response.headers.get("Retry-After");

  const retryAfter =
    retryHeader !== null && /^\d+$/.test(retryHeader)
      ? Number(retryHeader)
      : undefined;

  throw new ErrorClass(
    response.status,
    typeof data?.detail === "string"
      ? data.detail
      : fallback,
    retryAfter
  );
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (!(error instanceof ApiError)) {
    return fallback;
  }

  if (error.status === 429) {
    return error.retryAfter !== undefined
      ? `Too many requests. Please try again in ${error.retryAfter} seconds.`
      : "Too many requests. Please try again later.";
  }

  if (error.status === 503) {
    return "Service temporarily unavailable. Please try again later.";
  }

  return error.status < 500
    ? error.message
    : fallback;
}