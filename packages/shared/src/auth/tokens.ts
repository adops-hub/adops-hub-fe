// Access token só em memória (15 min). O refresh token NÃO fica no JavaScript:
// é um cookie HttpOnly gerenciado pelo backend, então um XSS não consegue lê-lo.
//
// `hasSessionHint` é apenas uma dica não sensível ("já houve login neste
// navegador") para não chamar /auth/refresh à toa para quem nunca entrou.
const HINT_KEY = "adops:session";

let accessToken: string | null = null;

export const getAccessToken = () => accessToken;
export const setAccessToken = (token: string) => {
  accessToken = token;
};

export const hasSessionHint = () => localStorage.getItem(HINT_KEY) === "1";
export const setSessionHint = () => localStorage.setItem(HINT_KEY, "1");

export function clearSession() {
  accessToken = null;
  localStorage.removeItem(HINT_KEY);
}
