import { z } from "zod";

export const productFields = [
  { name: "name", label: "Nombre", type: "text" },
  { name: "price", label: "Precio", type: "number", min: 0.01, step: "any" },
  { name: "quantity", label: "Cantidad", type: "number", min: 0, step: 1 },
];

export const productSchema = z.object({
  name: z.string().trim().min(3, "El nombre del producto debe tener al menos 3 caracteres."),
  price: z.number("Escribe un precio válido.")
    .min(0.01, "El precio debe ser de al menos 0.01."),
  quantity: z.number("Escribe una cantidad válida.")
    .int("La cantidad debe ser un número entero.")
    .min(0, "La cantidad no puede ser negativa."),
});
