import { handleExternalError } from "../../hooks/responceHandlers/useErrorHandler";
import { handleExternalSuccess } from "../../hooks/responceHandlers/useSuccessHandler";
import api from "../apiConfig";
import { Razor_Create_Order_API, Razor_Verify_API } from "../apiConsts";

export const createRazorpayOrder = async (payload) => {
  const response = await api.post(
    `${Razor_Create_Order_API}`,
    payload,
    {
      headers: { "Content-Type": "application/json" },
    }
  );
  return response.data; 
};

export const verifyRazorpayPayment = async (paymentResponse) => {
  const response = await api.post(
    `${Razor_Verify_API}`,
    paymentResponse,
    {
      headers: { "Content-Type": "application/json" },
    }
  );
  return response.data;
};



export const createPayOrder = async ({ amount, currency, receipt }) => {
  try {
    const response = await api.post(
      `${Razor_Create_Order_API}`,
      { amount, currency, receipt },
      { headers: { "Content-Type": "application/json" } }
    );

    handleExternalSuccess(response);
    return response.data;
  } catch (error) {
    handleExternalError(error);
    throw error;
  }
};

export const verifyPayment = async (paymentResponse) => {
  try {
    const response = await api.post(
      `${Razor_Verify_API}/api/payvalid/`,
      paymentResponse,
      { headers: { "Content-Type": "application/json" } }
    );

    handleExternalSuccess(response);
    return response.data;
  } catch (error) {
    handleExternalError(error);
    throw error;
  }
};
