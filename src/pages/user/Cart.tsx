import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";
import { useNavigate } from "react-router-dom";

type CartItem = {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl?: string | null;
  };
};

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartId, setCartId] = useState<string | null>(null);
  const [discounts, setDiscounts] = useState<any[]>([]);
  const navigate = useNavigate();

  async function load() {
    const res = await axiosClient.get("/cart/");
    const cart = res.data.cart;
    setCartId(cart?.id ?? null);
    setItems(cart?.items ?? []);
  }

  async function loadDiscounts() {
    const res = await axiosClient.get("/discount/active");
    setDiscounts(res.data.discounts ?? []);
  }

  useEffect(() => {
    load();
    loadDiscounts();
  }, []);

  async function remove(itemId: string) {
    await axiosClient.post("/cart/remove", { itemId });
    load();
  }

  async function update(itemId: string, q: number) {
    await axiosClient.post("/cart/update", { itemId, quantity: q });
    load();
  }

  function gotoCheckout() {
    if (!cartId) return alert("No cart");
    navigate("/checkout", { state: { cartId } });
  }

  const total = items.reduce((s, it) => s + it.product.price * it.quantity, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      {/* EMPTY CART */}
      {items.length === 0 && (
        <div className="text-center py-20 text-gray-500 text-lg">
          Your cart is empty. Add something nice ✨
        </div>
      )}

      {/* CART ITEMS */}
      <div className="space-y-4">
        {items.map((it) => (
          <div
            key={it.id}
            className="flex items-center gap-4 bg-white border rounded-xl p-4 shadow-sm"
          >
            {/* IMAGE */}
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {it.product.imageUrl ? (
                <img
                  src={it.product.imageUrl}
                  alt={it.product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400 text-xs">No Image</span>
              )}
            </div>

            {/* DETAILS */}
            <div className="flex-1">
              <div className="font-semibold text-gray-900 text-lg">
                {it.product.name}
              </div>
              <div className="text-gray-500 text-sm">₹{it.product.price}</div>
            </div>

            {/* QUANTITY */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => update(it.id, Math.max(1, it.quantity - 1))}
                className="px-3 py-1 border rounded-lg hover:bg-gray-100"
              >
                -
              </button>

              <div className="w-6 text-center font-semibold">{it.quantity}</div>

              <button
                onClick={() => update(it.id, it.quantity + 1)}
                className="px-3 py-1 border rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* REMOVE */}
            <button
              onClick={() => remove(it.id)}
              className="text-red-500 text-sm hover:underline ml-3"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* TOTAL & DISCOUNTS */}
      {items.length > 0 && (
        <div className="mt-8 bg-white border rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div className="text-xl font-bold">Total</div>
            <div className="text-xl font-semibold">₹{total.toFixed(2)}</div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Available Discounts</h4>
            {discounts.length === 0 ? (
              <div className="text-gray-500 text-sm">
                No active discounts right now.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {discounts.map((d) => (
                  <div
                    key={d.id}
                    className="px-3 py-1 border rounded-full text-sm bg-gray-50"
                  >
                    {d.discountCode}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={gotoCheckout}
            className="mt-5 w-full bg-black text-white py-3 rounded-full text-lg hover:bg-gray-900"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}
