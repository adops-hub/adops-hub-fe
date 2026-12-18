export type Role = "ADMIN" | "MANAGER" | "VIEWER";

export type TokenResponse = {
  accessToken: string;
  tokenType: string;
  /** segundos até o access token expirar (15 min no backend) */
  expiresIn: number;
  // O refresh token vai em cookie HttpOnly, nunca no corpo.
};

export type CurrentUser = {
  userId: string;
  agencyId: string;
  role: Role;
};

/** Por que a sessão terminou sem o usuário pedir. */
export type SessionEndReason = "expired" | "security";
