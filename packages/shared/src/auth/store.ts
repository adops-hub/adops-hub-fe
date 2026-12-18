import { create } from "zustand";
import {
  fetchMe,
  login as loginRequest,
  logout as logoutRequest,
  refreshSession,
  setSessionLostHandler,
} from "./service";
import { hasSessionHint } from "./tokens";
import type { CurrentUser, SessionEndReason } from "./types";

type AuthState = {
  /** `loading` até tentarmos restaurar a sessão ao abrir o app. */
  status: "loading" | "authenticated" | "anonymous";
  user: CurrentUser | null;
  endedReason: SessionEndReason | null;
  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

let bootstrapPromise: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  user: null,
  endedReason: null,

  // Uma única execução: em StrictMode o efeito roda duas vezes, e renovar
  // duas vezes um refresh token de uso único revogaria a sessão.
  bootstrap: () => {
    bootstrapPromise ??= (async () => {
      if (!hasSessionHint()) {
        set({ status: "anonymous" });
        return;
      }
      try {
        await refreshSession();
        set({ status: "authenticated", user: await fetchMe() });
      } catch {
        set({ status: "anonymous", user: null });
      }
    })();
    return bootstrapPromise;
  },

  login: async (email, password) => {
    await loginRequest(email, password);
    set({ status: "authenticated", user: await fetchMe(), endedReason: null });
  },

  logout: async () => {
    await logoutRequest();
    set({ status: "anonymous", user: null, endedReason: null });
  },
}));

// Sessão perdida (refresh recusado): a guarda de rotas leva ao login.
setSessionLostHandler((reason) =>
  useAuthStore.setState({ status: "anonymous", user: null, endedReason: reason }),
);
