import React, { useEffect, useState } from "react";
import { Link, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import {
  BsGraphUpArrow,
  BsBoxSeam,
  BsCartCheck,
  BsPeople
} from "react-icons/bs";
import AdminProducts from "./Admin/AdminProducts";
import AddProductForm from "./Admin/addProductFrome";
import EditProductForm from "./Admin/EditProductFrome";
import AdminOrdersPage from "./Admin/AdminOrdersPage";
import toast from "react-hot-toast";
import axios from "axios";

const AdminHomePage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data);

        if (res.data.type !== "admin") {
          toast.error("Unauthorized access");
          navigate("/login");
        } else {
          setUser(res.data);
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch user data");
        navigate("/login");
      });
  }, [navigate]); // ✅ fixed dependency warning

  return (
    <div className="flex w-full h-screen bg-slate-50">
      {/* Sidebar */}
      <div className="w-[20%] h-full bg-slate-200 shadow-md flex flex-col items-center py-10 gap-6">
        <h2 className="text-xl font-bold mb-6 text-slate-700">Admin Panel</h2>

        <Link
          to="/admin/dashboard"
          className="flex items-center gap-3 text-slate-700 hover:text-blue-600 hover:bg-slate-100 px-4 py-2 rounded-lg w-4/5 transition-all"
        >
          <BsGraphUpArrow className="text-lg" /> Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="flex items-center gap-3 text-slate-700 hover:text-blue-600 hover:bg-slate-100 px-4 py-2 rounded-lg w-4/5 transition-all"
        >
          <BsBoxSeam className="text-lg" /> Products
        </Link>

        <Link
          to="/admin/orders"
          className="flex items-center gap-3 text-slate-700 hover:text-blue-600 hover:bg-slate-100 px-4 py-2 rounded-lg w-4/5 transition-all"
        >
          <BsCartCheck className="text-lg" /> Orders
        </Link>

        <Link
          to="/admin/customers"
          className="flex items-center gap-3 text-slate-700 hover:text-blue-600 hover:bg-slate-100 px-4 py-2 rounded-lg w-4/5 transition-all"
        >
          <BsPeople className="text-lg" /> Customers
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="w-[80%] h-full bg-slate-100 flex">
        {user !== null && (
          <Routes>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />

            <Route
              path="/dashboard"
              element={
                <h1 className="text-3xl font-semibold text-slate-700">
                  Dashboard
                </h1>
              }
            />
            <Route path="/products" element={<AdminProducts />} />
            <Route path="/products/addProduct" element={<AddProductForm />} />
            <Route path="/products/editProduct" element={<EditProductForm />} />
            <Route path="/orders" element={<AdminOrdersPage />} />
            <Route
              path="/customers"
              element={
                <h1 className="text-3xl font-semibold text-slate-700">
                  Customers
                </h1>
              }
            />

            <Route
              path="*"
              element={
                <h1 className="text-3xl font-semibold text-red-600">
                  404 - Page not found
                </h1>
              }
            />
          </Routes>
        )}

        {user === null && (
          <div className="w-full h-full flex justify-center items-center">
            <div className="animate-spin rounded-full h-32 w-32 border-t border-b-2 border-accent"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminHomePage;
