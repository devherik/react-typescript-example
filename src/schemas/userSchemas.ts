import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.email(),
  is_email_verified: z.boolean(),
  name: z.string(),
  auth_provider_id: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CreateUserSchema = z.object({
  username: z.string().min(1, "Usuário obrigatório"),
  email: z.email("Email inválido"),
  is_email_verified: z.boolean().optional().default(false),
  password: z.string().min(6, "A senha deve conter no mínimo 6 caracteres"),
  name: z.string().min(1, "Nome obrigatório"),
  auth_provider_id: z.string().optional(),
});

export const UpdateUserSchema = z.object({
  id: z.string(),
  username: z.string().min(1, "Usuário obrigatório").optional(),
  email: z.email("Email inválido").optional(),
  is_email_verified: z.boolean().optional().default(false),
  password: z
    .string()
    .min(6, "A senha deve conter no mínimo 6 caracteres")
    .optional(),
  name: z.string().min(1, "Nome obrigatório").optional(),
  auth_provider_id: z.string().optional(),
});

export const UpdateUserPasswordSchema = z.object({
  id: z.string(),
  oldPassword: z.string().min(1, "Senha atual obrigatória"),
  newPassword: z
    .string()
    .min(6, "A nova senha deve conter no mínimo 6 caracteres"),
});

export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;
export type UpdateUserPassword = z.infer<typeof UpdateUserPasswordSchema>;
