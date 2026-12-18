import ky, { isHTTPError } from "ky";
import { API_URL } from "../config/env";
import {
  clearSession,
  getAccessToken,
  setAccessToken,
  setSessionHint,
} from "./tokens";
import type { CurrentUser, SessionEndReason, TokenResponse } from "./types";

// Cliente sem hooks (evita laço com o 401 do `api`) e com credenciais: é ele
// que envia/recebe o cookie HttpOnly do refresh token.
const http = ky.create({ prefix: API_URL, retry: 0, credentials: "include" });

const RENEW_MARGIN_MS = 60_000;
const MIN_RENEW_MS = 5_000;

let renewTimer: ReturnType<typeof setTimeout> | undefined;
let inflight: Promise<void> | null = null;
let onSessionLost: (reason: SessionEndReason) => void = () => {};

export function setSessionLostHandler(
  handler: (reason: SessionEndReason) => void,
) {
  onSessionLost = handler;
}

function applyTokens(t: TokenResponse) {
  setAccessToken(t.accessToken);
  setSessionHint();
  clearTimeout(renewTimer);
  // Renovação silenciosa em segundo plano, antes do access token expirar.
  const ms = Math.max(t.expiresIn * 1000 - RENEW_MARGIN_MS, MIN_RENEW_MS);
  renewTimer = setTimeout(() => {
    refreshSession().catch(() => {});
  }, ms);
}

export function endSession(reason: SessionEndReason) {
  clearTimeout(renewTimer);
  clearSession();
  onSessionLost(reason);
}

export async function login(email: string, password: string) {
  applyTokens(
    await http
      .post("auth/login", { json: { email, password } })
      .json<TokenResponse>(),
  );
}

// O refresh token é de uso único e o cookie é compartilhado entre abas: o lock
// serializa as renovações, e a aba seguinte já envia o cookie novo.
const withLock = <T>(fn: () => Promise<T>): Promise<T> =>
  navigator.locks ? navigator.locks.request("adops-refresh", fn) : fn();

/**
 * Renova a sessão. Requisições concorrentes compartilham UMA renovação. Só
 * encerra a sessão quando o backend recusa; falha de rede apenas propaga.
 */
export function refreshSession(): Promise<void> {
  inflight ??= withLock(async () => {
    try {
      applyTokens(await http.post("auth/refresh").json<TokenResponse>());
    } catch (error) {
      if (isHTTPError(error) && [400, 401, 403].includes(error.response.status)) {
        endSession("expired");
      }
      throw error;
    }
  }).finally(() => {
    inflight = null;
  });
  return inflight;
}

export async function logout() {
  clearTimeout(renewTimer);
  clearSession();
  // Idempotente no backend, que também limpa o cookie; falha de rede não
  // deve impedir a saída local.
  await http.post("auth/logout").catch(() => {});
}

export function fetchMe() {
  return http
    .get("auth/me", { headers: { Authorization: `Bearer ${getAccessToken()}` } })
    .json<CurrentUser>();
}

