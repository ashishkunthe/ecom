import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);

  const [showEdit, setShowEdit] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editImg, setEditImg] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  function fetchProducts() {
    axiosClient
      .post("/product/get-products")
      .then((r) => setProducts(r.data.products || []));
  }

  async function remove(id: string) {
    if (!confirm("Delete product?")) return;
    await axiosClient.post(`/product/delete-product/${id}`);
    setProducts((prev) => prev.filter((x) => x.id !== id));
  }

  // OPEN EDIT MODAL
  function openEdit(p: any) {
    setSelectedProduct(p);
    setEditName(p.name);
    setEditPrice(p.price);
    setEditDesc(p.description);
    setEditImg(p.imageUrl);
    setShowEdit(true);
  }

  // UPDATE PRODUCT
  async function updateProduct(e: any) {
    e.preventDefault();
    try {
      await axiosClient.post(`/product/update-product/${selectedProduct.id}`, {
        name: editName,
        price: editPrice,
        description: editDesc,
        imageUrl: editImg,
      });

      alert("Product updated");
      setShowEdit(false);
      fetchProducts();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Update failed");
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-5">Admin Products</h2>

      {/* No products */}
      {products.length === 0 && (
        <div className="text-gray-600 text-center py-20 text-lg">
          Admin hasn’t added any products yet.
        </div>
      )}

      <div className="space-y-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between border p-4 bg-white rounded shadow-sm"
          >
            <div className="flex items-center gap-4">
              {p.imageUrl ? (
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-16 h-16 object-cover rounded"
                />
              ) : (
                <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-sm text-gray-500">
                  No Image
                </div>
              )}

              <div>
                <div className="font-semibold text-lg">{p.name}</div>
                <div className="text-gray-500 text-sm">₹{p.price}</div>

                {/* DESCRIPTION ADDED HERE */}
                <div className="text-gray-600 text-xs mt-1 line-clamp-2">
                  {p.description || "No description"}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {/* EDIT BUTTON */}
              <button
                onClick={() => openEdit(p)}
                className="px-4 py-1 bg-black text-white rounded hover:bg-neutral-800"
              >
                Edit
              </button>

              <button
                onClick={() => remove(p.id)}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {showEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>

            <form onSubmit={updateProduct} className="flex flex-col gap-3">
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Name"
                className="border p-2 rounded"
                required
              />

              <input
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                placeholder="Price"
                type="number"
                className="border p-2 rounded"
                required
              />

              <textarea
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                placeholder="Description"
                className="border p-2 rounded"
              />

              <input
                value={editImg}
                onChange={(e) => setEditImg(e.target.value)}
                placeholder="Image URL"
                className="border p-2 rounded"
              />

              <div className="flex justify-between mt-3">
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white rounded hover:bg-neutral-800"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
