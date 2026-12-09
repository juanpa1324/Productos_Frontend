import axios from "./axiosInstance";

export const createOrderRequest = (order) => axios.post("/orders", order);
export const getOrdersRequest = (signal) => axios.get("/orders", { signal });
export const updateOrderStatusRequest = (id, status) => axios.put(`/orders/${id}`, { status });
export const deleteOrderRequest = (id) => axios.delete(`/orders/${id}`);
