import { z } from "zod";

export const TokenSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresAt: z.number(),
});

export const TokenHydratedSchema = z.object({
  refreshToken: z.string(),
});

export const LoginCredentialsSchema = z.object({
  email: z.string().min(1, "Email obrigatório"),
  password: z.string().min(1, "Senha obrigatória"),
});

export const ResponseSchema = z.object({
  code: z.number(),
  status: z.string(),
  message: z.string(),
  data: z.any().optional(),
});

export type Token = z.infer<typeof TokenSchema>;
export type TokenHydrated = z.infer<typeof TokenHydratedSchema>;
export type LoginCredentials = z.infer<typeof LoginCredentialsSchema>;
export type Response = z.infer<typeof ResponseSchema>;