import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import mediaUpload from "../../utils/mediaUpload";

const AddProductForm = () => {
  const [productId, setProductId] = useState("");
  const [productName, setProductName] = useState("");
  const [alternativeNames, setAlternativeNames] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [productPrice, setProductPrice] = useState("");
  const [productLastPrice, setProductLastPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();

    const altNames = alternativeNames.split(",");

    const promisesArray = [];

   
    for (let i = 0; i < imageFiles.length; i++) {
      promisesArray[i] = mediaUpload(imageFiles[i]);
    }

    const imgUrls = await Promise.all(promisesArray);

    console.log(imgUrls);

    const product = {
      productId,
      productName,
      altName: altNames,
      images: imgUrls,
      price: productPrice,
      lastPrice: productLastPrice,
      stock: productStock,
      description: productDescription,
    };

    const token = localStorage.getItem("token");
    try {
      await axios.post("http://localhost:5000/api/products", product, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      toast.success("Product added successfully!");
      navigate("/admin/products");
    } catch (error) {
      toast.error("Failed to add product");
      console.error(error.response?.data || error.message);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-600 to-slate-800 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-center text-slate-700 mb-6">
          Add Your Product
        </h1>

        <form className="flex flex-col gap-4">
          {/* Product ID */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">Product ID</label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="Enter Product ID"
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
              placeholder="Enter Product Name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          {/* Alternative Names */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">
              Alternative Names
            </label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="Enter Alternative Names"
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
              placeholder="Enter Product Price"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
            />
          </div>

          {/* Product Last Price */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">
              Product Last Price
            </label>
            <input
              type="Number"
              className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="Enter Product Price"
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
              placeholder="Enter Available Stock"
              value={productStock}
              onChange={(e) => setProductStock(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <label className="font-medium text-slate-700">
              Product Description
            </label>
            <textarea
              className="border border-gray-300 rounded-lg p-2 h-24 focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="Enter Product Description"
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-700 text-white font-semibold py-2 rounded-lg hover:bg-slate-600 transition-all duration-200"
            onClick={submit}
          >
            Add Product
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

export default AddProductForm;
