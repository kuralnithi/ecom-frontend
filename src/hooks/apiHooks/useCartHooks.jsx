import { useMutation, useQuery } from "@tanstack/react-query";
import { addOrUpdateCartAPI, getUserCartAPI, removeCartItemAPI } from "../../api/cart/cartapi";
import { handleExternalSuccess } from "../responceHandlers/useSuccessHandler";
import { handleExternalError, handleInternalError } from "../responceHandlers/useErrorHandler";


export const useCartMutations = () => {
  // Fetch cart (query)
  const getCartMutation = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      try {
        const res = await getUserCartAPI();
        handleExternalSuccess(res); // show success toast
        return res;
      } catch (err) {
        handleExternalError(err); // show error toast
        throw err;
      }
    },
  });

  // Add or update cart (mutation)
  const addOrUpdateCartMutation = useMutation({
    mutationFn: async (cartItems) => {
      try {
        const res = await addOrUpdateCartAPI(cartItems);
        handleExternalSuccess(res); // show success toast
            getCartMutation.refetch()

        return res;
      } catch (err) {
        handleExternalError(err); // show error toast
        throw err;
      }
    },
    onError: (error) => handleInternalError(error),
  });



const removeCartItemMutation = useMutation({
    mutationFn: async (productId) => {
      try {
        const res = await removeCartItemAPI(productId);
        handleExternalSuccess(res);
            getCartMutation.refetch()

        return res;
      } catch (err) {
        handleExternalError(err);
        throw err;
      }
    },
    onError: (error) => handleInternalError(error),
  });

  return { getCartMutation, addOrUpdateCartMutation,removeCartItemMutation };
};


