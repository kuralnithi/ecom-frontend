import { toast } from "react-toastify";

export const handleExternalError = (error) => {
  const statusCode = error?.response?.status;
  const message =
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again.";

  console.log("Error statusCode:", statusCode, "Full error:", error);

  if ([400, 401, 403, 404, 409, 422, 500].includes(statusCode)) {
    toast.error(message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  }
};

/**
 * Handles unexpected frontend errors (JS runtime issues)
 * e.g., TypeErrors, network failure, undefined property access
 */
export const handleInternalError = (error) => {
  const message =
    error?.message ||
    error?.response?.data?.message ||
    "Something went wrong. Please try again.";

  // Optional filter for noisy errors
  if (message !== "Cannot read properties of undefined (reading '0')") {
    toast.error(message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  }

  console.error("Internal error caught:", error);
};
