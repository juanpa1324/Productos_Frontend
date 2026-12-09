export const formatPrice = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
}).format;
