import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../../Features/ProductSlice";
import { Link, useNavigate } from "react-router-dom";
import Hoc from "../userlogin/Hoc";
import { userValid } from "../../Features/UserSlice";
import { emptyCart } from "../../Features/CartSlice";
import EmptyCart from "../error pages/EmptyCart";
import { useProductMutations } from "../../hooks/apiHooks/useProductHooks.js";

function ProductManagementPage() {
  const userType = useSelector((state) => state.userStore.userTypeState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { getProductsMutation, deleteProductMutation } = useProductMutations();
  const [products, setProducts] = useState([]);

  // ✅ Load all products on mount
  useEffect(() => {
    getProductsMutation.mutate(null, {
      onSuccess: (res) => {
        const productList = res?.data?.products || [];
        setProducts(productList);
        dispatch(fetchData(productList));
      },
    });
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    dispatch(userValid(false));
    dispatch(emptyCart());
    localStorage.removeItem("ecom-token");
    localStorage.removeItem("ecom-oauth");
    navigate("/");
  };

  // ✅ Navigate to add product page
  const handleAddProduct = () => {
    navigate("/addupdateproduct");
  };

  // ✅ Navigate to edit product page
  const handleEditProduct = (product) => {
    navigate(`/addupdateproduct?productid=${product._id || product.id}`);
  };

  // ✅ Delete product
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProductMutation.mutate(id, {
        onSuccess: () => {
          const updatedList = products.filter((p) => p._id !== id && p.id !== id);
          setProducts(updatedList);
          dispatch(fetchData(updatedList));
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header controls */}
        {userType === "admin" && (
          <div className="flex justify-between items-center mb-8">
            <Link
              to="/admin"
              className="bg-red-600 text-white rounded-lg px-5 py-2 font-semibold shadow-md hover:bg-red-500 transition"
            >
              Admin Control
            </Link>

            <button
              onClick={handleAddProduct}
              className="bg-green-600 text-white rounded-lg px-5 py-2 font-semibold shadow-md hover:bg-green-500 transition"
            >
              + Add New Product
            </button>
          </div>
        )}

        {/* Products grid */}
        {products.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product._id || product.id}
                className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-lg transition-all p-5 flex flex-col items-center text-center"
              >
                <img
                  src={product.image || product.images?.[0]?.image}
                  alt={product.name}
                  className="h-48 w-full object-contain rounded-lg mb-4"
                />
                <h3 className="font-semibold text-lg text-gray-800 mb-1">
                  {product.name}
                </h3>
                <p className="text-gray-600 font-medium mb-3">
                  ₹ {product.price}
                </p>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-500 transition font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id || product.id)}
                    className="bg-red-600 text-white px-4 py-1 rounded-md hover:bg-red-500 transition font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Hoc(ProductManagementPage);
