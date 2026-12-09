import axios from "./axiosInstance";

export const getProductsRequest = (catalog, signal) =>
  axios.get(catalog ? "/getallproducts" : "/products", { signal });

export const getProductRequest = (id, signal) =>
  axios.get(`/products/${id}`, { signal });

export const createProductRequest = (product) => axios.post("/products", product);

export const updateProductRequest = (id, product, replaceImage) =>
  axios.put(replaceImage ? `/products/updatewithimage/${id}` : `/products/${id}`, product);

export const deleteProductRequest = (id) => axios.delete(`/products/${id}`);
