import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import mediaUpload from "../../utils/mediaUpload";

const EditProductForm = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;

  // Redirect if product not found
  if (!product) {
    navigate("/admin/products");
    return null;
  }

  // Safely handle altNames

  const altNames = product.altName?.join(",") || "";

  // Correct state mapping
  const [productId, setProductId] = useState(product.productId);
  const [productName, setProductName] = useState(product.productName);
  const [alternativeNames, setAlternativeNames] = useState(altNames);
  const [imageFiles, setImageFiles] = useState([]);
  const [productPrice, setProductPrice] = useState(product.price || 0);
  const [productLastPrice, setProductLastPrice] = useState(product.lastPrice || 0);
  const [productStock, setProductStock] = useState(product.stock || 0);
  const [productDescription, setProductDescription] = useState(product.description || "");

  async function submit(e) {
    e.preventDefault(); // Prevent form reload

    const altNamesArray = alternativeNames.split(",").map(name => name.trim());

    let imgUrls = product.images || [];

    if (imageFiles.length > 0) {
      const uploadPromises = imageFiles.map(file => mediaUpload(file));
      imgUrls = await Promise.all(uploadPromises);
    }

    const productData = {
      productId,
      productName,
      altName: altNamesArray, 
      images: imgUrls,
      price: productPrice,
      lastPrice: productLastPrice,
      stock: productStock,
      description: productDescription,
    };
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/${product.productId}`,
        productData,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );
      toast.success("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      toast.error("Failed to update product");
      console.error(error.response?.data || error.message);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-600 to-slate-800 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-center text-slate-700 mb-6">
          Edit Product
        </h1>

        <form className="flex flex-col gap-4">
          {/* Product ID */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product ID</label>
            <input
              disabled
              type="text"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
            />
          </div>

          {/* Product Name */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product Name</label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          {/* Alternative Names */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Alternative Names</label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={alternativeNames}
              onChange={(e) => setAlternativeNames(e.target.value)}
            />
          </div>

          {/* Images */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Images</label>
            <input
              type="file"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              multiple
              onChange={(e) => setImageFiles(Array.from(e.target.files))}
            />
          </div>

          {/* Product Price */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product Price</label>
            <input
              type="Number"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
            />
          </div>

          {/* Product Last Price */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product Last Price</label>
            <input
              type="Number"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={productLastPrice}
              onChange={(e) => setProductLastPrice(e.target.value)}
            />
          </div>

          {/* Product Stock */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product Stock</label>
            <input
              type="Number"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={productStock}
              onChange={(e) => setProductStock(e.target.value)}
            />
          </div>

          {/* Product Description */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product Description</label>
            <textarea
              className="border border-gray-300 rounded-lg p-2 h-24 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-700 text-white font-semibold py-2 rounded-lg hover:bg-slate-600 transition-all duration-200"
            onClick={submit}
          >
            Update Product
          </button>

          <Link
            to="/"
            className="text-center text-slate-500 text-sm mt-2 hover:underline"
          >
            ← Back to Dashboard
          </Link>
        </form>
      </div>
    </div>
  );
};

export default EditProductForm;
