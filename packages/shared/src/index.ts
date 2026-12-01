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

export { api, setAccessToken, problemOf } from "./config/api";
export type { Problem, FieldViolation } from "./config/api";
