"use client";
import { useUser } from "@/hooks/useAuth";
import {
  useShowcategorey,
  useShowproduct,
  useShoworder,
} from "../../../hooks/project.js";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function Analysishomepage() {
  // Users
  const { data: usersData } = useUser();
  const users = Array.isArray(usersData) ? usersData : usersData?.data || [];

  // Categories
  const { data: allcat } = useShowcategorey();
  const categoreys = allcat?.data || [];

  // Products
  const { data: productsData } = useShowproduct();
  const products = productsData?.data || [];

  // Invoices (orders)
  const { data: ordersData } = useShoworder();
  const orders = Array.isArray(ordersData) ? ordersData : ordersData?.data || [];

  // ===== Chart data =====
  const barData = [
    { name: "Users", value: users.length },
    { name: "Categories", value: categoreys.length },
    { name: "Products", value: products.length },
    { name: "Invoices", value: orders.length },
  ];

  const pieData = [
    { name: "Users", value: users.length },
    { name: "Categories", value: categoreys.length },
    { name: "Products", value: products.length },
    { name: "Invoices", value: orders.length },
  ];

  const COLORS = ["#3b82f6", "#eab308", "#22c55e", "#ef4444"];

  const stats = [
    {
      label: "Users",
      count: users.length,
      icon: "fas fa-users text-blue-500",
    },
    {
      label: "Categories",
      count: categoreys.length,
      icon: "fas fa-layer-group text-yellow-500",
    },
    {
      label: "Products",
      count: products.length,
      icon: "fas fa-box-open text-green-500",
    },
    {
      label: "Invoices",
      count: orders.length,
      icon: "fas fa-file-invoice-dollar text-red-500",
    },
  ];

  return (
    <>
      {/* ===== Stat cards ===== */}
      <div className="anlysis m-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="box flex justify-between items-center bg-white rounded-xl p-4 border border-gray-900 shadow hover:shadow-lg transition mb-8"
            >
              <div className="info">
                <h4 className="text-2xl font-bold">{s.count}</h4>
              </div>
              <div className="name text-right">
                <i className={s.icon}></i>
                <h5>{s.label}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Charts ===== */}
      <div className="chart m-3 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar chart */}
        <div className="bg-white rounded-xl p-4 border border-gray-900 shadow">
          <h3 className="font-bold text-lg mb-4">Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-xl p-4 border border-gray-900 shadow">
          <h3 className="font-bold text-lg mb-4">Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}

export default Analysishomepage;