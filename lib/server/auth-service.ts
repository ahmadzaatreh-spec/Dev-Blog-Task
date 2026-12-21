import "server-only";

import { ApiError, ensureApiSuccess } from "./api-error";

import type {
  LoginRequest,
  SignupRequest,
  TokenResponse,
  MessageResponse,
  User,
} from "../types";


export interface AuthService {
  login(data: LoginRequest): Promise<TokenResponse>;
  signup(data: SignupRequest): Promise<MessageResponse>;
  logout(token: string): Promise<MessageResponse>;
  getCurrentUser(token: string): Promise<User | null>;
}


export class AuthApiError extends ApiError {}


export function createAuthService(
  baseUrl: string,
  fetcher: typeof fetch
): AuthService {

  const base = baseUrl.replace(/\/+$/, "");

  async function request(
    path: string,
    init?: RequestInit
  ): Promise<Response> {

    return fetcher(`${base}${path}`, {
      ...init,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
  }

  async function json<T>(
    response: Response
  ): Promise<T> {

    await ensureApiSuccess(
      response,
      AuthApiError,
      "Authentication request failed."
    );

    return response.json() as Promise<T>;
  }

  return {
    async login(data) {
      const response = await request("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      return json<TokenResponse>(response);
    },

    async signup(data) {
      const response = await request("/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      return json<MessageResponse>(response);
    },

    async logout(token) {
      const response = await request("/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return json<MessageResponse>(response);
    },

    async getCurrentUser(token) {
      const response = await request("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        return null;
      }

      return json<User>(response);
    },
  };
}