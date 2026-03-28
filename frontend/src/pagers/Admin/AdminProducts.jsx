import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaPencilAlt, FaPlus, FaTrash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [productsLoaded, setProductsLoaded] = useState(false); 

  useEffect(() => {
    if (!productsLoaded) {
      axios
        .get(import.meta.env.VITE_BACKEND_URL+"/api/products")
        .then((res) => {
          console.log(res.data);
          setProducts(res.data);
          setProductsLoaded(true); 
        })
        .catch((err) => {
          console.error("Error fetching products:", err);
        });
    }
  }, [productsLoaded]);

  const navigate =useNavigate();

  return (
    <div className="p-8 bg-gray-50 min-h-screen relative">
      {/* Floating Add Button */}
      <Link
        to="/admin/products/addProduct"
        className="fixed right-8 bottom-8 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        title="Add Product"
      >
        <FaPlus className="text-2xl" />
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Admin Products
      </h1>

      <div className="overflow-x-auto shadow-md rounded-xl bg-white">
        <table className="min-w-full text-sm text-left text-gray-600">
          <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white uppercase text-sm">
            <tr>
              <th className="py-3 px-6">Product ID</th>
              <th className="py-3 px-6">Product Name</th>
              <th className="py-3 px-6">Price</th>
              <th className="py-3 px-6">Last Price</th>
              <th className="py-3 px-6">Stock</th>
              <th className="py-3 px-6">Description</th>
              <th className="py-3 px-6 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100 transition duration-200"
                >
                  <td className="py-3 px-6 font-medium text-gray-800">
                    {product.productId}
                  </td>
                  <td className="py-3 px-6">{product.productName}</td>
                  <td className="py-3 px-6 text-green-600 font-semibold">
                    Ru{product.price}
                  </td>
                  <td className="py-3 px-6 text-gray-500 line-through">
                    Ru{product.lastPrice}
                  </td>
                  <td className="py-3 px-6">{product.stock}</td>
                  <td className="py-3 px-6">{product.description}</td>
                  <td className="py-3 px-6 flex justify-center space-x-4">
                    <button
                      className="text-blue-500 hover:text-blue-700 transition duration-200"
                      title="Edit Product"
                      onClick={()=>{
                        navigate("/admin/products/editProduct" ,{state: {product : product}} )
                      }}
                    >
                      <FaPencilAlt />
                    </button>
                    <button
                      className="text-red-500 hover:text-red-700 transition duration-200"
                      title="Delete Product"
                      onClick={() => {
                        alert(product.productId);
                        const token = localStorage.getItem("token"); 

                        axios
                          .delete(
                            `http://localhost:5000/api/products/${product.productId}`,
                            {
                              headers: {
                                Authorization: "Bearer " + token,
                              },
                            }
                          )
                          .then((res) => {
                            console.log(res.data);
                            toast.success(res.data.message || "Product deleted successfully");
                            setProductsLoaded(false); 
                          })
                          .catch((err) => {
                            toast.error("Failed to delete product");
                            console.error(err.response?.data || err.message);
                          });
                      }}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
