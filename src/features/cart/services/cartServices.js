import axiosClient from "@/services/axiosClient";

export const cartApi = {
  getUserCarts: (userId) => axiosClient.get(`/carts/user/${userId}`),

  createCart: (payload) => axiosClient.post("/carts", payload),

  updateCart: (cartId, payload) => axiosClient.put(`/carts/${cartId}`, payload),

  getAllProducts: () => axiosClient.get("/products"),
};
