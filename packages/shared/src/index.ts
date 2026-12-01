import { create } from "zustand";

type ClientState = {
  clientId: string | null;
  setClientId: (id: string | null) => void;
};

export const useClientStore = create<ClientState>((set) => ({
  clientId: null,
  setClientId: (clientId) => set({ clientId }),
}));

export { muiTheme } from "./theme";
export { AppProviders } from "./AppProviders";
