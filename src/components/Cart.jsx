import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Hoc from "./userlogin/Hoc";
import EmptyCart from "./error pages/EmptyCart";
import { useCartMutations } from "../hooks/apiHooks/useCartHooks";
import { useRazorpayPayment } from "../hooks/apiHooks/razorpayHooks";
import { QueryClient } from "@tanstack/react-query";

function Cart() {
  const navigate = useNavigate();


  const { getCartMutation, addOrUpdateCartMutation,removeCartItemMutation } = useCartMutations();
  const { paymentHandler, createOrderMutation, verifyPaymentMutation } = useRazorpayPayment();
  const { data, refetch } = getCartMutation;

  const cartItems = data?.items || [];
  // Fetch cart items on mount
  useEffect(() => {
    getCartMutation.refetch()
  }, []);

  // Calculate total
  const total = Math.floor(
    cartItems.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0)
  );

  // Update cart in both UI and backend (API expects {product_id, quantity})
  const handleQtyChange = (productId, delta) => {
    const updatedCart = cartItems.map((item) =>
      item.product.id === productId
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    const updatedItem = updatedCart.find((item) => item.product.id === productId);
    addOrUpdateCartMutation.mutate({
      product_id: productId,
      quantity: updatedItem.quantity
    });
  };


const handleRemoveItem = (productId) => {
  removeCartItemMutation.mutate(productId, {
    onSuccess: () => {
    },
  });
};

  const handlePayNow = () => {
    paymentHandler({
      amount: total,
      currency: "INR",
      receipt: "order_" + Date.now(),
    });
  };

  if (!cartItems.length) return <EmptyCart />;

  return (
    <div>
      <main className="space-y-2 mt-1">
        {cartItems.map((cartItem, idx) => (
          <div key={idx} className="bg-gray-200 flex font-bold justify-center space-x-16 py-2 px-2">
            <div className="itemimage w-36 md:w-96 py-2 bg-white flex flex-col items-center rounded-2xl">
              <img src={cartItem.product.image} alt="" />
              <h1>{cartItem.product.name}</h1>
            </div>

            <div className="w-56 md:w-96 bg-white text-sm text-center flex flex-col justify-center rounded-2xl">
              <div className="heading relative bottom-0 bg-gray-200">
                <span>COST DETAILS</span>
              </div>
              <div className="amount">{` ₹${Math.round(cartItem.product.price)}`}</div>
              <div className="mul">x</div>
              <div className="qty">{cartItem.quantity}</div>
              <div className="total bg-green-200">
                ₹{Math.round(cartItem.product.price) * cartItem.quantity}
              </div>

              <div className="itemdetails mt-6 flex justify-center space-x-2">
                <button
                  onClick={() => handleQtyChange(cartItem.product.id, 1)}
                  className="px-2 py-1 bg-green-500 text-white rounded"
                >
                  +
                </button>
                <button
                  onClick={() => handleQtyChange(cartItem.product.id, -1)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                >
                  -
                </button>
                <button
                  onClick={() => handleRemoveItem(cartItem.product.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Remove
                </button>
                <a
                  href={`/productview?id=${cartItem.product.id}`}
                  className="bg-purple-600 hover:bg-purple-400 px-3 py-2 rounded text-white"
                >
                  view
                </a>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-green-200 flex justify-center font-bold">
          TOTAL = ₹{total}
        </div>

        <div className="pay bg-gray-100 flex flex-col items-center space-y-2">
          <button
            onClick={handlePayNow}
            disabled={createOrderMutation.isPending}
            className="bg-yellow-400 w-48 animate-pulse active:animate-ping px-4 py-2 text-white font-bold rounded"
          >
            {createOrderMutation.isPending ? "Processing..." : "Pay Now"}
          </button>
          {verifyPaymentMutation.isPending && <p>Verifying payment...</p>}
          <div className="home-link py-4">
            <a
              href="/productpage"
              className="bg-purple-600 hover:bg-purple-400 text-white px-2 py-1 rounded"
            >
              Continue Shopping
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Hoc(Cart);
