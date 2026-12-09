import { z } from "zod";

export function validateCard(number) {
  if (!/^\d{13,19}$/.test(number) || /^0+$/.test(number)) return false;

  let sum = 0;
  for (let index = number.length - 1; index >= 0; index--) {
    let digit = Number(number[index]);
    if ((number.length - 1 - index) % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

const name = z.string().trim()
  .min(3, "El nombre debe tener al menos 3 caracteres.")
  .max(50, "El nombre no puede exceder 50 caracteres.");

const pickupSchema = z.object({
  paymentMethod: z.literal("pickup"),
  userName: name,
});

const cardSchema = z.object({
  paymentMethod: z.literal("card"),
  cardName: name.regex(/^[\p{L}\p{M} ]+$/u, "Usa solo letras y espacios."),
  cardNumber: z.string().transform((value) => value.replace(/\s/g, ""))
    .refine(validateCard, "El número de tarjeta no es válido."),
  expirationDate: z.string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Usa el formato MM/AA.")
    .refine((value) => {
      const [month, year] = value.split("/").map(Number);
      const today = new Date();
      return year > today.getFullYear() % 100 ||
        (year === today.getFullYear() % 100 && month >= today.getMonth() + 1);
    }, "La tarjeta está vencida."),
  ccv: z.string().regex(/^\d{3}$/, "El código debe tener 3 dígitos."),
});

export const paymentSchema = z.discriminatedUnion("paymentMethod", [pickupSchema, cardSchema]);
