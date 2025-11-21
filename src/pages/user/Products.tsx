import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string | null;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axiosClient
      .post("/product/get-products")
      .then((r) => setProducts(r.data.products || []));
  }, []);

  async function addToCart(productId: string) {
    try {
      await axiosClient.post("/cart/add", { productId, quantity: 1 });
      alert("Added to cart");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Add to cart failed");
    }
  }

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">
        Products
      </h2>

      {/* EMPTY STATE */}
      {products.length === 0 && (
        <div className="text-center text-gray-600 text-lg mt-20">
          Admin hasn't added any products yet.
        </div>
      )}

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
          >
            {/* IMAGE — 70% height */}
            <div className="h-56 bg-gray-100 flex items-center justify-center">
              {p.imageUrl ? (
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-gray-400 text-sm">No image</span>
              )}
            </div>

            {/* INFO — 30% height */}
            <div className="p-3">
              <h3 className="font-semibold text-gray-900 text-sm">{p.name}</h3>

              <div className="mt-2 flex items-center justify-between">
                <div className="text-lg font-semibold text-gray-900">
                  ₹{p.price}
                </div>

                <button
                  onClick={() => addToCart(p.id)}
                  className="px-3 py-1 bg-gray-900 text-white rounded-full text-xs hover:bg-black transition-all"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
