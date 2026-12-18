import { create } from "zustand";

type ClientState = {
  clientId: string | null;
  setClientId: (id: string | null) => void;
};

export const useClientStore = create<ClientState>((set) => ({
  clientId: null,
  setClientId: (clientId) => set({ clientId }),
}));

export * from "./theme/theme";
export { AppProviders } from "./providers/AppProviders";

export { api, problemOf, statusOf } from "./config/api";
export type { Problem, FieldViolation } from "./config/api";

export { useAuthStore } from "./auth/store";
export type { CurrentUser, Role, SessionEndReason } from "./auth/types";
