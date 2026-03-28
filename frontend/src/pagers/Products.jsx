// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import ProductCard from "../components/productCard";


// // function Products() {
// //   const [products, setProducts] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     // Fetch all products from backend
// //     axios
// //       .get(import.meta.env.VITE_BACKEND_URL + "/api/products")
// //       .then((res) => {
// //         setProducts(res.data);
// //         setLoading(false);
// //       })
// //       .catch((err) => {
// //         toast.error("Failed to fetch products");
// //         setLoading(false);
// //       });
// //   }, []);

// //   if (loading) {
// //     return <div className="text-center mt-10 text-2xl">Loading...</div>;
// //   }

// //   if (products.length === 0) {
// //     return <div className="text-center mt-10 text-2xl">No products found</div>;
// //   }

// //   return (
// //     <div className="w-full h-full flex flex-wrap justify-center gap-4 p-4 bg-gray-300">
// //       {products.map((product) => (
// //         <ProductCard key={product.productId} product={product} />
// //       ))}
// //     </div>
// //   );
// // }

// // export default Products;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import ProductCard from "../components/productCard";
// // 1. Import the X icon
// import { Search, X } from "lucide-react"; 

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState("");

//   useEffect(() => {
//     axios
//       .get(import.meta.env.VITE_BACKEND_URL + "/api/products")
//       .then((res) => {
//         setProducts(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         toast.error("Failed to fetch products");
//         setLoading(false);
//       });
//   }, []);

//   const filteredProducts = products.filter((product) =>
//     product.productName.toLowerCase().includes(query.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <div className="w-full h-screen flex justify-center items-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-7xl mx-auto">
        
//         {/* --- Search Panel --- */}
//         <div className="mb-8 flex flex-col items-center">
//             <h1 className="text-3xl font-bold text-gray-800 mb-6">Our Collection</h1>
            
//             <div className="relative w-full max-w-lg">
//                 {/* Left Search Icon */}
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <Search className="h-5 w-5 text-gray-400" />
//                 </div>

//                 <input
//                     type="text"
//                     // Added 'pr-10' (padding-right) so text doesn't hide behind the X icon
//                     className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all"
//                     placeholder="Search for products..."
//                     value={query}
//                     onChange={(e) => setQuery(e.target.value)}
//                 />

//                 {/* 2. Right Close Icon (Conditional Rendering) */}
//                 {query.length > 0 && (
//                   <button 
//                     onClick={() => setQuery("")} // 3. Clear the query
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-400 hover:text-red-500 transition-colors"
//                   >
//                     <X className="h-5 w-5" />
//                   </button>
//                 )}
//             </div>
//         </div>

//         {/* --- Product Grid --- */}
//         {filteredProducts.length === 0 ? (
//           <div className="w-full h-64 flex flex-col justify-center items-center text-gray-500">
//              <Search size={48} className="mb-4 opacity-20" />
//              <p className="text-xl font-medium">No products found</p>
//              <p className="text-sm">Try adjusting your search terms.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {filteredProducts.map((product) => (
//               <ProductCard key={product.productId} product={product} />
//             ))}
//           </div>
//         )}
        
//       </div>
//     </div>
//   );
// }

// export default Products;
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ProductCard from "../components/ProductCard.jsx";
import { Search, X } from "lucide-react";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  
  // --- New State for toggling visibility ---
  const [showSearch, setShowSearch] = useState(false);
  const inputRef = useRef(null); // To auto-focus when opened

  useEffect(() => {
    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Failed to fetch products");
        setLoading(false);
      });
  }, []);

  // Auto-focus the input when search opens
  useEffect(() => {
    if (showSearch && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showSearch]);

  const handleCloseSearch = () => {
    setQuery("");       // Clear the text
    setShowSearch(false); // Hide the bar
  };

  const filteredProducts = products.filter((product) =>
    product.productName.toLowerCase().includes(query.toLowerCase())
  );

  // --- Loading State ---
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50">
        <div className="animate-spin rounded-full h-16 w-16 border-[4px] border-slate-200 border-t-blue-600"></div>
        <p className="mt-4 text-slate-500 font-medium animate-pulse">Loading collection...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col items-center mb-12 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Our Exclusive Collection
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Discover premium quality products curated just for you.
            </p>
          </div>

          {/* --- Toggleable Search Section --- */}
          <div className="h-16 w-full flex justify-center items-center">
            
            {!showSearch ? (
              /* 1. The "Show Search" Trigger Button */
              <button 
                onClick={() => setShowSearch(true)}
                className="group flex items-center gap-2 px-6 py-3 bg-white text-slate-600 font-medium rounded-full shadow-md hover:shadow-xl hover:text-blue-600 hover:scale-105 transition-all duration-300 border border-slate-100"
              >
                <Search className="h-5 w-5" />
                <span>Search Products</span>
              </button>
            ) : (
              /* 2. The Active Search Bar */
              <div className="relative w-full max-w-xl animate-fade-in-up">
                <div className="relative flex items-center bg-white rounded-2xl shadow-xl ring-1 ring-blue-100">
                  
                  {/* Search Icon */}
                  <div className="pl-5 text-blue-500">
                    <Search className="h-5 w-5" />
                  </div>

                  <input
                    ref={inputRef}
                    type="text"
                    className="w-full bg-transparent py-3 pl-3 pr-12 text-lg text-slate-800 placeholder-slate-400 focus:outline-none rounded-2xl"
                    placeholder="What are you looking for?"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />

                  {/* Close/Hide Button */}
                  <button
                    onClick={handleCloseSearch}
                    className="absolute right-3 p-2 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                    title="Close Search"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- Product Grid --- */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="bg-white p-6 rounded-full shadow-sm mb-4">
              <Search className="h-12 w-12 text-slate-300" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-1">
              No products found
            </h3>
            <p className="text-slate-500 max-w-xs">
              Try adjusting your search or view our full collection.
            </p>
            <button 
              onClick={handleCloseSearch}
              className="mt-6 text-blue-600 font-medium hover:underline"
            >
              View all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.productId} className="flex justify-center">
                 <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;