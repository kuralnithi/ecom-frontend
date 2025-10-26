import { useMutation } from "@tanstack/react-query";
import { addProductorUpdate, getProduct, getProducts, deleteProduct } from "../../api/product/productapi";
import { handleExternalSuccess } from "../responceHandlers/useSuccessHandler";
import { handleInternalError } from "../responceHandlers/useErrorHandler";

// Single consolidated hook for all product mutations
export const useProductMutations = () => {
  // Fetch all products
  const getProductsMutation = useMutation({
    mutationFn: getProducts,

    onSuccess: (data) => {
      // handleExternalSuccess(data);
      // Optional: dispatch(fetchData(data.products));
    },
    onError: (error) => {
      handleInternalError(error);
    },
  });

  // Fetch a single product by ID
  const getProductMutation = useMutation({
    mutationFn: getProduct,
    onSuccess: (data) => {
      // handleExternalSuccess(data);
    },
    onError: (error) => {
      handleInternalError(error);
    },
  });

  // Add or update product
  const addOrUpdateProductMutation = useMutation({
    mutationFn: (payload) => addProductorUpdate(payload),
    onSuccess: (data) => {
      handleExternalSuccess(data);
      // Optional: dispatch(fetchData(data.products));
    },
    onError: (error) => {
      handleInternalError(error);
    },
  });

  // Delete product
  const deleteProductMutation = useMutation({
    mutationFn: (itemId) => deleteProduct(itemId),
    onSuccess: (data) => {
      handleExternalSuccess(data);
      // Optional: do any cache invalidation or Redux update here
    },
    onError: (error) => {
      handleInternalError(error);
    }
  });

  // Expose mutations as properties of an object











  
  return {
    getProductsMutation,
    getProductMutation,
    addOrUpdateProductMutation,
    deleteProductMutation,
  };
};
