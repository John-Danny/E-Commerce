import axios from "axios";

const url = "https://fakestoreapi.com";

export const getProducts = async (filters) => {
  console.log(filters);
  const params = new URLSearchParams({ ...filters, page: 1, limit: 4 });
  try {
    const response = await axios.get(`${url}/products`, { params: params });
    return response.data;
  } catch (e) {
    console.error(e);
    throw e;
  }
};

export const getSingleProduct = async (id) => {
  try {
    const response = await axios.get(`${url}/products/${id}`);
    return response.data;
  } catch (e) {
    console.error(e);
    throw e;
  }
};
