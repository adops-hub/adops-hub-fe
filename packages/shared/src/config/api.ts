import ky, { isHTTPError } from "ky";

export type FieldViolation = { field: string; message: string };
export type Problem = {
  title?: string;
  detail?: string;
  errors?: FieldViolation[];
};

let accessToken: string | null = null;
export const setAccessToken = (t: string | null) => {
  accessToken = t;
};

export const api = ky.create({
  prefix: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api/v1",
  retry: 0,
  hooks: {
    beforeRequest: [
      ({ request }) => {
        if (accessToken)
          request.headers.set("Authorization", `Bearer ${accessToken}`);
      },
    ],
  },
});

export function problemOf(error: unknown): Problem | null {
  return isHTTPError(error) ? ((error.data as Problem) ?? null) : null;
}
