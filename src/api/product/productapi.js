
import api from "../apiConfig";
import { Products_ADDUPDATEAPI, Products_GETAPI } from "../apiConsts";

export const getProducts = async () => {
    try {
        const response = await api.get(`${Products_GETAPI}`);
        return response;
    } catch (error) {
        console.error("Error fetching products:", error);

    }
};


export const getProduct = async (itemId) => {
    try {
        const response = await api.get(`/api/product/${itemId}`);
        console.log("responce---",response)
        return response;
    } catch (error) {
        console.error("Error fetching product:", error);

    }
};


export const addProductorUpdate =async (payload) => {
    try {

 const responce = await api.post(
  `${Products_ADDUPDATEAPI}`,
  payload,
  {
    headers: {
      "Content-Type": "application/json",
    },
  }
);

return responce
        
    } catch (error) {
console.log(error,"erroe")

    }
}




export const deleteProduct = async (itemId) => {
    try {
        const response = await api.delete(`/api/product/${itemId}`);
        console.log("responce---",response)
        return response;
    } catch (error) {
        console.error("Error deleting product:", error);

    }
};
