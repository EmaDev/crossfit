import { z } from "zod";

// ─── PRIMITIVAS REUTILIZABLES ───────────────────
export const emailSchema = z
  .string()
  .min(1, "El correo es obligatorio")
  .email("Formato de correo inválido");

export const passwordSchema = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
  .regex(/[0-9]/, "Debe contener al menos un número");

export const requiredString = (field: string) =>
  z.string().min(1, `${field} es obligatorio`);

// ─── SCHEMAS DE EJEMPLO ─────────────────────────

/** Login */
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "La contraseña es obligatoria"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/** Registro */
export const registerSchema = z
  .object({
    name: requiredString("El nombre"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

/** Contacto */
export const contactSchema = z.object({
  name: requiredString("El nombre"),
  email: emailSchema,
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

export type ContactFormData = z.infer<typeof contactSchema>;