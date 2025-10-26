import { toast } from "react-toastify";

export const handleExternalSuccess = (result) => {
  const statusCode = result?.status || result?.response?.status;

  if ([200, 201].includes(statusCode)) {
    const message =
      result?.data?.message ||
      result?.message ||
      "Success.";

    toast.success(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  }
};
