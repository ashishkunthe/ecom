import React, { useState } from "react";
import axiosClient from "../../utils/axiosClient";
import { useLocation, useNavigate } from "react-router-dom";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const cartId = (location.state as any)?.cartId;
  const [discountCode, setDiscountCode] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/cart/checkout", {
        cartId,
        discountCode,
      });
      if (res.data.orderId) {
        alert("Order placed");
        navigate("/products");
      } else {
        alert(res.data.message || "Checkout failed");
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || "Checkout error");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 border">
        {/* TITLE */}
        <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
          Checkout
        </h2>

        {/* SUB TEXT */}
        <p className="text-sm text-gray-500 text-center mb-6">
          Apply a discount code if you have one.
        </p>

        {/* FORM */}
        <form onSubmit={submit} className="space-y-5">
          <div>
            <input
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              placeholder="Discount code (optional)"
              className="w-full border rounded-xl px-4 py-3 text-gray-700 focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          <button className="w-full bg-black text-white py-3 rounded-xl text-lg font-medium hover:bg-gray-900 transition-all">
            Place Order
          </button>

          <div className="text-center text-sm text-gray-400 mt-4">
            Your order will be placed instantly.
          </div>
        </form>
      </div>
    </div>
  );
}
