import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userRegister, userLogin, verifyToken, resetPasswordApi, googleOAuthLogin } from "../../api/auth/auth";
import { userType, userValid } from "../../Features/UserSlice";
import { ResetPasswordAPI } from "../../api/apiConsts";
import { handleExternalError, handleInternalError } from "../responceHandlers/useErrorHandler";
import { GoogleLogin } from "@react-oauth/google";
import { handleExternalSuccess } from "../responceHandlers/useSuccessHandler";

export const useUserRegister = () => {
  return useMutation({
    mutationFn: (payload) => userRegister(payload),
    onSuccess: (data) => {
      console.log(" User registered successfully", data);
    },
    onError: (error) => {
      console.error(" Registration failed:", error);
    },
  });
};

export const useUserLogin = () => {
  return useMutation({
    mutationFn: (payload) => userLogin(payload),
    onSuccess: (data) => {
      console.log("User logged in successfully", data);
    },
    onError: (error) => {
      console.error(" Login failed:", error);
    },
  });
};

export const useVerifyToken = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: verifyToken,
    onSuccess: (data) => {
      console.log("Token verified successfully:", data);
      dispatch(userValid(true));
      dispatch(userType(data.user.usertype));
      navigate("/productpage");
    },
    onError: (error) => {
      console.error("Token verification failed:", error);
      dispatch(userValid(false));
      localStorage.removeItem("ecom-token");
      localStorage.removeItem("refresh_token");
      navigate("/login");
    },
  });
};


export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPasswordApi,
    onError: handleInternalError, // handles frontend JS errors
  });
};

export const useGoogleLoginHandler = (userTypeInp = "customer") => {

const useGoogleOAuth = () => {
  return useMutation({
    mutationFn: ({ credential, usertype }) => googleOAuthLogin(credential, usertype),
  });
};
  const { mutate: googleLoginMutate } = useGoogleOAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const GoogleLoginButton = () => (
    <div className="gLogin bg-gray-200 rounded-md p-2 flex justify-center">
      <GoogleLogin
        size="medium"
        shape="pill"
        width="250"
        onSuccess={(credentialResponse) => {
          googleLoginMutate(
            { credential: credentialResponse.credential, usertype: userTypeInp },
            {
              onSuccess: (data) => {
                handleExternalSuccess(data);

                if (data.access) {
                  localStorage.setItem("ecom-token", data.access);
                  localStorage.setItem("ecom-oauth", "true");
                  dispatch(userValid(true));
                  navigate("/productpage");
                }
              },
              onError: (error) => {
                handleExternalError(error);
              },
            }
          );
        }}
        onError={() => handleExternalError("Error during Google login")}
      />
    </div>
  );

  return { GoogleLoginButton };
};
