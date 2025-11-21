import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AdminStats() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function loadStats() {
      const token = localStorage.getItem("token");
      try {
        const res = await axiosClient.get("/admin/stats", {
          headers: {
            Authorization: `${token}`,
          },
        });
        setStats(res.data);
      } catch (err) {
        console.log(err);
        alert("Failed to load stats");
      }
    }

    loadStats();
  }, []);

  if (!stats)
    return (
      <p className="p-6 text-center text-gray-500 text-lg">Loading stats...</p>
    );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          color="border-blue-500"
        />
        <StatCard
          title="Total Items Sold"
          value={stats.totalItemsSold}
          color="border-green-500"
        />
        <StatCard
          title="Revenue Before Discount"
          value={`₹${stats.totalRevenueBefore}`}
          color="border-purple-500"
        />
        <StatCard
          title="Revenue After Discount"
          value={`₹${stats.totalRevenueAfter}`}
          color="border-indigo-500"
        />
        <StatCard
          title="Total Discount Given"
          value={`₹${stats.totalDiscountGiven}`}
          color="border-red-500"
        />
      </div>

      {/* DISCOUNT CODES */}
      <h3 className="text-2xl font-bold mt-10 mb-3">Discount Codes</h3>

      <div className="bg-white rounded-xl shadow p-4 border">
        {stats.discounts.length === 0 ? (
          <p className="text-gray-500 text-center py-4">
            No discount codes available.
          </p>
        ) : (
          stats.discounts.map((d: any) => (
            <div
              key={d.id}
              className="flex justify-between items-center border-b last:border-none py-3"
            >
              <div>
                <p className="font-semibold text-lg">{d.discountCode}</p>
                <p
                  className={`text-sm ${
                    d.isActive ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {d.isActive ? "Active" : "Used"}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-sm rounded font-medium ${
                  d.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {d.isActive ? "Available" : "Consumed"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// REUSABLE CARD COMPONENT
function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: any;
  color: string;
}) {
  return (
    <div
      className={`bg-white rounded-xl shadow p-5 border-l-4 ${color} transition hover:shadow-md`}
    >
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}
