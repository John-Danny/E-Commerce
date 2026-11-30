import axiosClient from "@/services/axiosClient";

export const productApi = {
  get: (filters) => {
    console.log(filters);
    let params;
    if (filters.category) {
      params = new URLSearchParams({ ...filters, page: 1, limit: 4 });
    } else {
      params = new URLSearchParams({ page: 1, limit: 6 });
    }

    return axiosClient.get("/products", { params: params });
  },

  getSingle: (id) => axiosClient.get(`/products/${id}`),
};
