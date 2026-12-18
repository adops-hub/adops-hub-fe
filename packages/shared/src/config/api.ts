import ky, { isHTTPError } from "ky";
import { API_URL } from "./env";
import { refreshSession } from "../auth/service";
import { getAccessToken, hasSessionHint } from "../auth/tokens";

export type FieldViolation = { field: string; message: string };
export type Problem = {
  title?: string;
  detail?: string;
  errors?: FieldViolation[];
};

export const api = ky.create({
  prefix: API_URL,
  // Nenhuma repetição automática; só o retry forçado após renovar o token.
  retry: { limit: 1, methods: [], statusCodes: [] },
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const token = getAccessToken();
        if (token) request.headers.set("Authorization", `Bearer ${token}`);
      },
    ],
    afterResponse: [
      async ({ request, response, retryCount }) => {
        if (response.status !== 401 || retryCount > 0 || !hasSessionHint()) {
          return;
        }
        try {
          await refreshSession(); // concorrentes aguardam a mesma renovação
        } catch {
          return; // sessão encerrada (ou rede fora): o 401 segue para o chamador
        }
        const headers = new Headers(request.headers);
        headers.set("Authorization", `Bearer ${getAccessToken()}`);
        return ky.retry({
          request: new Request(request, { headers }),
          code: "TOKEN_REFRESHED",
        });
      },
    ],
  },
});

export function problemOf(error: unknown): Problem | null {
  return isHTTPError(error) ? ((error.data as Problem) ?? null) : null;
}

/** Status HTTP de um erro do `api`, ou null se não for erro HTTP (ex.: rede). */
export function statusOf(error: unknown): number | null {
  return isHTTPError(error) ? error.response.status : null;
}
