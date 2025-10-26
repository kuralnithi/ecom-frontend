// src/hooks/useRazorpayPayment.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { createRazorpayOrder, verifyRazorpayPayment } from "../../api/payment/razorpayapi";
import { emptyCart } from "../../Features/CartSlice";
import { handleExternalError, handleInternalError } from "../responceHandlers/useErrorHandler";
import { handleExternalSuccess } from "../responceHandlers/useSuccessHandler";

export const useRazorpayPayment = () => {
  const [payResponse, setPayResponse] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const createOrderMutation = useMutation({
    mutationFn: createRazorpayOrder,
  });

  const verifyPaymentMutation = useMutation({
    mutationFn: verifyRazorpayPayment,
  });

  const paymentHandler = async ({ amount, currency = "INR", receipt }) => {
    try {
      const order = await createOrderMutation.mutateAsync({
        amount,
        currency,
        receipt,
      });


      const options = {
        key: "rzp_test_SnAvRvQ7rZxHVf",
        amount: amount * 100,
        currency: "INR",
        name: "K-Shopping",
        description: "Test Transaction",
        image: "https://example.com/your_logo",
        order_id: order?.data?.id,
        handler: async function (response) {
          try {
            const paymentResponse = {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            };

            const verification = await verifyPaymentMutation.mutateAsync(
              paymentResponse
            );

            setPayResponse(verification);
            console.log("Payment Verified:", verification);
            dispatch(emptyCart());
            setTimeout(() => navigate("/productpage"), 500);
          } catch (err) {
            console.error("Payment verification error:", err);
            handleInternalError(err)
          }
        },
        prefill: {
          name: "Customer Name",
          email: "kuralnithi1999@gmail.com",
          contact: "9000090000",
        },
        notes: {
          address: "Razorpay Corporate Office",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on("payment.failed", function (response) {
      });
      rzp1.open();
    } catch (error) {
      console.error("Error during payment:", error);
    }
  };

  return {
    paymentHandler,
    payResponse,
    createOrderMutation,
    verifyPaymentMutation,
  };
};
