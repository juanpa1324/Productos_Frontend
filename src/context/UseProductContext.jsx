import { createContext, useContext } from "react";

export const ProductContext = createContext();

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts debe usarse dentro de ProductsProvider");
  return context;
}
