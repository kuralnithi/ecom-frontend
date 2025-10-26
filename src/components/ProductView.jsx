import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Hoc from "./userlogin/Hoc";
import { useProductMutations } from "../hooks/apiHooks/useProductHooks.js.js";
import { useCartMutations } from "../hooks/apiHooks/useCartHooks";

function ProductView() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const itemId = searchParams.get("id");

  // Cart quantity stored in local state only
  const [quantity, setQuantity] = useState(1);

  // Product fetch logic
  const { data: fetchedProduct, mutate: getProductMutate } = useProductMutations().getProductMutation;
  // Cart API logic
  const { addOrUpdateCartMutation, getCartMutation } = useCartMutations();

  // Fetch product on load
  useEffect(() => {
    if (itemId) getProductMutate(itemId);
  }, [itemId, getProductMutate]);

  // Optionally: fetch current cart to set quantity if item is there
  useEffect(() => {
    getCartMutation?.refetch?.().then((res) => {
      const cart = res?.data;
      if (cart && cart.items && itemId) {
        const cartItem = cart.items.find(
          (item) => String(item.product.id) === String(itemId)
        );
        if (cartItem) setQuantity(cartItem.quantity);
      }
    });
  }, [itemId]);

  // Change quantity and sync with API
  const handleQuantityChange = (delta) => {
    const newQty = Math.max(1, quantity + delta);
    setQuantity(newQty);
    addOrUpdateCartMutation.mutate({
      product_id: fetchedProduct?.data?.product?.id,
      quantity: newQty,
    });
  };

  const handleBuyNow = () => {
    addOrUpdateCartMutation.mutate({
      product_id: fetchedProduct?.data?.product?.id,
      quantity,
    });
    navigate("/cart");
  };

  return (
    <div>
      <main>
        <div className="product-details-main flex flex-col md:flex-row md:justify-center md:space-around md:text-xl md:space-x-36 md:py-5 items-center">
          <div className="product-img my-5 rounded-xl py-4 shadow-xl md:flex md:flex-col md:w-56 bg-gray-100">
            <img src={fetchedProduct?.data?.product?.image} alt="" />
            <div className="cart-options flex flex-col items-center space-y-5">
              <div className="cartbtn flex items-center mt-4 space-x-2">
                <button onClick={() => handleQuantityChange(-1)}>
                  <img
                    className="w-10"
                    src="https://www.svgrepo.com/show/426588/button-circle-previous.svg"
                    alt="Decrease"
                  />
                </button>
                <div className="bg-gray-600 w-8 rounded text-center text-white font-bold">
                  {quantity}
                </div>
                <button onClick={() => handleQuantityChange(1)}>
                  <img
                    className="w-10"
                    src="https://www.svgrepo.com/show/426587/button-circle-next.svg"
                    alt="Increase"
                  />
                </button>
              </div>
              <button
                className="buy bg-yellow-400 w-32 text-center font-thin rounded px-1 py-1 cursor-pointer hover:bg-yellow-300 active:bg-yellow-700"
                onClick={handleBuyNow}
              >
                Buy now
              </button>
              <button
                className="bg-yellow-500 w-auto px-2 rounded py-1 hover:bg-yellow-300 active:bg-yellow-700"
                onClick={() => navigate("/productpage")}
              >
                continue shopping
              </button>
            </div>
          </div>

          <div className="product-details flex flex-col items-center space-y-5 bg-gray-200 rounded-2xl px-6 md:w-96">
            <span className="font-thin bg-gray-100 mt-5 rounded-xl px-2 text-center">
              PRODUCT DETAILS
            </span>
            <div className="product-name">
              <span className="font-bold">Product name :</span>
              <span>{fetchedProduct?.data?.product?.name}</span>
            </div>
            <div className="Product-price">
              <span className="font-bold">Product price :</span>
              <span>{`₹${fetchedProduct?.data?.product?.price}`}</span>
            </div>
            <div className="Product-seller">
              <span className="font-bold">Product seller :</span>
              <span>{fetchedProduct?.data?.product?.seller}</span>
            </div>
            <div className="Product-ratings">
              <span className="font-bold">Product ratings :</span>
              <span>{fetchedProduct?.data?.product?.ratings}</span>
            </div>
            <div className="Product-description text-center py-2">
              <h2 className="font-bold">Product-description</h2>
              <div className="w-36">{fetchedProduct?.data?.product?.description}</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Hoc(ProductView);
