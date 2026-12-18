import { z } from "zod";

// Limites espelham o backend (AdminRequest / AgencyRequest).
export const registerSchema = z
  .object({
    agencyName: z
      .string()
      .trim()
      .min(2, "Informe o nome da agência.")
      .max(150, "Use no máximo 150 caracteres."),
    name: z
      .string()
      .trim()
      .min(2, "Informe seu nome.")
      .max(150, "Use no máximo 150 caracteres."),
    email: z.email("Informe um e-mail válido.").max(254),
    password: z
      .string()
      .min(10, "Use pelo menos 10 caracteres.")
      .max(72, "Use no máximo 72 caracteres."),
    confirmPassword: z.string().min(1, "Confirme sua senha."),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas não conferem.",
  });

export type RegisterForm = z.infer<typeof registerSchema>;
