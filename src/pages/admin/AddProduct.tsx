import React, { useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/product/add-product", {
        name,
        description,
        price: Number(price),
        imageUrl,
        inStock: true,
      });

      alert(res.data.message || "Product added");
      setName("");
      setPrice("");
      setDescription("");
      setImageUrl("");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Add product failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-xl p-8 border">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-wide">
          Add Product
        </h2>

        <form onSubmit={submit} className="space-y-5">
          {/* NAME */}
          <div>
            <label className="text-gray-700 text-sm font-medium">
              Product Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nike Air Jordan"
              className="w-full mt-1 p-3 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* PRICE */}
          <div>
            <label className="text-gray-700 text-sm font-medium">
              Price (₹)
            </label>
            <input
              value={price as any}
              type="number"
              onChange={(e) =>
                setPrice(e.target.value ? Number(e.target.value) : "")
              }
              placeholder="4999"
              className="w-full mt-1 p-3 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* IMAGE URL */}
          <div>
            <label className="text-gray-700 text-sm font-medium">
              Image URL
            </label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/shoe.jpg"
              className="w-full mt-1 p-3 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-black"
            />

            {imageUrl && (
              <img
                src={imageUrl}
                alt="Preview"
                className="mt-3 w-36 h-36 object-cover rounded-lg border"
              />
            )}
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-gray-700 text-sm font-medium">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Product details..."
              className="w-full mt-1 p-3 h-28 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* BUTTON — Premium Black */}
          <button
            className="w-full py-3 rounded-lg 
            bg-black text-white font-semibold tracking-wide
            shadow-lg hover:bg-neutral-900 active:bg-neutral-800
            transition-all duration-200"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
