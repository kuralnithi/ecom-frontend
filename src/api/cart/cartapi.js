import api from "../apiConfig";
import { Cart_ADDUPDATE, Cart_DELETEAPI, Cart_GET } from "../apiConsts";

export const addOrUpdateCartAPI = async (payload) => {
  const response = await api.post(`${Cart_ADDUPDATE}`, payload, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`, // if JWT auth
    },
  });
  return response.data;
};

export const getUserCartAPI = async () => {
  const response = await api.get(`${Cart_GET}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return response.data;
};

export const removeCartItemAPI = async (ProductId) => {
  const response = await api.delete(`${Cart_DELETEAPI(ProductId)}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return response.data;
};
