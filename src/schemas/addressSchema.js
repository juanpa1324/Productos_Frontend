import { z } from "zod";

export const addressSchema = z.object({
  name: z.string().trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(50, "El nombre no puede exceder 50 caracteres.")
    .regex(/^[\p{L}\p{M} ]+$/u, "El nombre solo puede contener letras y espacios."),
  address: z.string().trim()
    .min(10, "La dirección debe tener al menos 10 caracteres.")
    .max(200, "La dirección no puede exceder 200 caracteres.")
    .regex(/^[\p{L}\p{M}\p{N} .,#-]+$/u, "La dirección contiene caracteres no válidos."),
  phone: z.string().trim()
    .regex(/^\+?[\d ()-]+$/, "Usa números, espacios, paréntesis, guiones y un signo + inicial.")
    .transform((phone) => phone.replace(/\s+/g, ""))
    .refine((phone) => /^\d{10,15}$/.test(phone.replace(/\D/g, "")),
      "El teléfono debe contener de 10 a 15 dígitos."),
});
