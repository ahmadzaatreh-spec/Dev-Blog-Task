import "server-only";

import { ApiError, ensureApiSuccess } from "./api-error";

import type {
  User,
  UserUpdate,
  UserRoleUpdate,
  RegistrationRequest,
  RegistrationStatus,
} from "@/lib/types";


type Fetcher = (
  url: string,
  init?: RequestInit
) => Promise<Response>;


export class AdminApiError extends ApiError {}


export function createAdminService(
  baseUrl: string,
  fetcher: Fetcher
) {

  const base = baseUrl.replace(/\/+$/, "");


  async function request(
    path: string,
    init?: RequestInit
  ): Promise<Response> {

    const response = await fetcher(`${base}${path}`, {
      ...init,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });

    await ensureApiSuccess(
      response,
      AdminApiError,
      "Admin request failed."
    );

    return response;
  }


  async function json<T>(
    path: string,
    init?: RequestInit
  ): Promise<T> {

    const response = await request(path, init);

    return response.json() as Promise<T>;
  }


  return {

    // Registration management

    getRegistrations(status?: RegistrationStatus) {

      const query = status
        ? `?status=${encodeURIComponent(status)}`
        : "";

      return json<RegistrationRequest[]>(
        `/admin/registrations/${query}`
      );
    },


    getRegistrationById(id: number) {

      return json<RegistrationRequest>(
        `/admin/registrations/${id}`
      );
    },


    confirmRegistration(id: number) {

      return json<RegistrationRequest>(
        `/admin/registrations/${id}/confirm`,
        {
          method: "PATCH",
        }
      );
    },


    rejectRegistration(id: number, reason?: string) {

      return json<RegistrationRequest>(
        `/admin/registrations/${id}/reject`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reason: reason || null,
          }),
        }
      );
    },


    async deleteRegistration(id: number): Promise<void> {

      await request(`/admin/registrations/${id}`, {
        method: "DELETE",
      });
    },


    // User management

    getUsers(isActive?: boolean) {

      const query =
        isActive === undefined
          ? ""
          : `?is_active=${isActive}`;

      return json<User[]>(`/admin/users/${query}`);
    },


    getUserById(id: number) {

      return json<User>(`/admin/users/${id}`);
    },


    updateUser(id: number, data: UserUpdate) {

      return json<User>(`/admin/users/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    },


    updateUserRole(id: number, data: UserRoleUpdate) {

      return json<User>(`/admin/users/${id}/role`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    },


    async revokeUserSessions(id: number): Promise<void> {

      await request(`/admin/users/${id}/revoke-sessions`, {
        method: "POST",
      });
    },
  };
}