import { handleExternalError, handleInternalError } from "../../hooks/responceHandlers/useErrorHandler";
import { handleExternalSuccess } from "../../hooks/responceHandlers/useSuccessHandler";
import api from "../apiConfig";
import { LoginAPI, OAuthAPI, RegisterAPI, ResetPasswordAPI, TokenVerifyAPI } from "../apiConsts";
export const userRegister = async (payload) => {
  try {
    const response = await api.post(`${RegisterAPI}`, payload);

    if ([200, 201].includes(response.status)) {
      handleExternalSuccess(response);
      return response.data;
    } else {
      handleExternalError(response);
      return response.data;
    }
  } catch (error) {
    handleInternalError(error);
    throw error;
  }
};

export const userLogin = async ({emailid, password}) => {
  try {
    const response = await api.post(`${LoginAPI}`, { emailid, password });

    console.log("Login successful:", response);
    if ([200, 201].includes(response.status)) {
      const { access_token, refresh_token } = response.data;
      console.log('response--', response);
      // Store tokens
      localStorage.setItem("ecom-token", access_token);
      localStorage.setItem("refresh_token", refresh_token);

      handleExternalSuccess(response);
      return response.data.data;
    } else {
      handleExternalError(response);
      return response.data;
    }
  } catch (error) {
    handleInternalError(error);
    throw error;
  }
};

export const userLogout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  window.location.href = "/login";
};




export const verifyToken = async (token) => {
  console.log("Verifying token:", token);
  const response = await api.get(`${TokenVerifyAPI}`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },

  });

  // Only return if status is success
  if ([200, 201].includes(response.status)) {
    console.log("Token verified successfully:", response.data);
    handleExternalSuccess(response);
    return response.data; // <-- resolves query
  }

  // If status is not 200/201, throw error so React Query triggers onError
  handleExternalError(response);
  throw new Error(response.data?.message || "Token verification failed");
};




export const resetPasswordApi = async ({ token, password }) => {
  try {
    const response = await api.post(
      `${ResetPasswordAPI}`,
      { token, password },
      { headers: { "Content-Type": "application/json" } }
    );

    handleExternalSuccess(response);

    return response.data; 
  } catch (error) {
    handleExternalError(error);
    throw error;
  }
};






export const googleOAuthLogin = async (credential, usertype) => {
  try {
    const response = await api.post(
      `${OAuthAPI}`,
      { usertype },
      {
        headers: {
          Authorization: credential,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error in googleOAuthLogin:", error);
    // Axios throws structured errors; handle accordingly
    throw error.response?.data || error.message;
  }
};




