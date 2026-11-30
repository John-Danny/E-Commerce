import axiosClient from "@/services/axiosClient";

export const authApi = {
  login: (credentials) => {
    return axiosClient.post("/auth/login", credentials);
  },

  getSingleUser: (id) => {
    return axiosClient.get(`/users/${id}`);
  },
};
