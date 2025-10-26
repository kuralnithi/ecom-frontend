import React, { useEffect, useState } from "react";
import Hoc from "./userlogin/Hoc.jsx";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { userValid } from "../Features/UserSlice.jsx";
import { emptyCart } from "../Features/CartSlice.jsx";
import Notauth from "./error pages/Notauth.jsx";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { useProductMutations } from "../hooks/apiHooks/useProductHooks.js.js";

function AddUpdateProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const productid = searchParams.get("productid");
  const [isEditMode, setIsEditMode] = useState(false);

  const userType = useSelector((state) => state.userStore.userTypeState);

  const {
    getProductMutation,
    addOrUpdateProductMutation: {
      mutate: addOrUpdateProduct,
      isLoading,
    },
  } = useProductMutations();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      price: "",
      description: "",
      image: "",
      category: "",
      seller: "",
      stock: "",
    },
  });

  // Fetch product details if editing
useEffect(() => {
  if (!productid) return;

  setIsEditMode(true);

  const fetchProductDetails = async () => {
    try {
      const res = await getProductMutation.mutateAsync(productid);
      const selected = res?.data?.product;
      if (selected) {
        setValue("name", selected.name || "");
        setValue("price", selected.price || "");
        setValue("description", selected.description || "");
        setValue(
          "image",
          selected.images?.length
            ? selected.images[0]?.image
            : selected.image || ""
        );
        setValue("category", selected.category || "");
        setValue("seller", selected.seller || "");
        setValue("stock", selected.stock || "");
      }
    } catch (error) {
      toast.error("Failed to fetch product details");
    }
  };

  fetchProductDetails();
}, [productid]); // ✅ only depend on productid

  const handleLogout = () => {
    dispatch(userValid(false));
    dispatch(emptyCart());
    localStorage.removeItem("ecom-token");
    localStorage.removeItem("ecom-oauth");
    navigate("/");
  };

  const onSubmit = (data) => {
    const payload = {
      ...data,
      ...(isEditMode && { id: productid }),
    };

    addOrUpdateProduct(payload, {
      onSuccess: () => {
        toast.success(
          isEditMode
            ? "✅ Product updated successfully!"
            : "🎉 Product added successfully!"
        );
        if (!isEditMode) reset(); // clear form if adding new
      },
      onError: () => {
        toast.error("❌ Failed to save product");
      },
    });
  };

  // if (userType !== "admin") return <Notauth />;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 p-6">
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8 border border-gray-100 transition-all hover:shadow-gray-300">
        <h1 className="text-3xl font-semibold text-gray-800 text-left mb-6">
          {isEditMode ? " Update Product" : "🛒 Add New Product"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Product Name</label>
            <input
              type="text"
              {...register("name", { required: "Product name is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          {/* Price */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Price ($)</label>
            <input
              type="number"
              min="0"
              {...register("price", { required: "Price is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea
              rows="3"
              {...register("description", { required: "Description is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
            ></textarea>
            {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
          </div>

          {/* Image */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Image URL</label>
            <input
              type="text"
              {...register("image", { required: "Image URL is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Category</label>
            <input
              type="text"
              {...register("category", { required: "Category is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
          </div>

          {/* Seller */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Seller</label>
            <input
              type="text"
              {...register("seller", { required: "Seller is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.seller && <p className="text-red-500 text-sm">{errors.seller.message}</p>}
          </div>

          {/* Stock */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Stock</label>
            <input
              type="number"
              min="0"
              {...register("stock", { required: "Stock quantity is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            {errors.stock && <p className="text-red-500 text-sm">{errors.stock.message}</p>}
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 flex justify-center">
            <button
              type="submit"
              disabled={isLoading}
              className={`px-8 py-2 rounded-lg font-semibold text-white shadow-lg transform transition-all ${
                isEditMode
                  ? "bg-gradient-to-r from-yellow-500 to-orange-400 hover:shadow-yellow-300"
                  : "bg-gradient-to-r from-blue-500 to-indigo-500 hover:shadow-indigo-300"
              } ${isLoading ? "opacity-70 cursor-not-allowed" : "hover:-translate-y-0.5"}`}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="animate-spin w-5 h-5" />
                  Processing...
                </span>
              ) : isEditMode ? (
                "Update Product"
              ) : (
                "Add Product"
              )}
            </button>
          </div>
        </form>

        <div className="text-center mt-8">
          <Link
            to="/productpage"
            className="text-blue-600 hover:text-blue-800 font-medium underline"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Hoc(AddUpdateProduct);
