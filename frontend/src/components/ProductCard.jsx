// import React from "react";
// import { Link } from "react-router-dom";

// function ProductCard({ product }) {
//   return (
//     <Link to={`/productInfo/${product.productId}`}>
//       <div className="w-full sm:w-[250px] md:w-[300px] lg:w-[320px] bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col m-2">

//         {/* Image */}
//         <div className="relative w-full h-48 sm:h-56 md:h-60 lg:h-64">
//           <img
//             src={product.images?.[0]}
//             alt={product.productName}
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/50 to-transparent"></div>
//         </div>

//         {/* Product Info */}
//         <div className="p-3 flex flex-col justify-between flex-1">
//           <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 truncate">
//             {product.productName}
//           </h2>

//           {/* Price */}
//           <div className="mt-2 flex items-center gap-2 sm:gap-3">
//             <span className="text-green-600 font-semibold text-base sm:text-lg md:text-xl">
//               LKR {product.lastPrice?.toFixed(2)}
//             </span>

//             {product.lastPrice < product.price && (
//               <span className="text-gray-400 line-through text-sm sm:text-base md:text-lg">
//                 LKR {product.price?.toFixed(2)}
//               </span>
//             )}
//           </div>
//         </div>

//       </div>
//     </Link>
//   );
// }

// export default ProductCard;


import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  // Logic remains unchanged
  const hasDiscount = product.lastPrice < product.price;

  return (
    <Link to={`/productInfo/${product.productId}`} className="block h-full w-full">
      {/* Changes made to "Show Card":
         1. shadow-sm: Adds a subtle shadow by default so the card pops.
         2. border-gray-200: Adds a light grey border so the edges are visible.
         3. rounded-xl: Slightly softer corners for a modern card feel.
      */}
      <div className="group relative w-full h-full bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col overflow-hidden">

        {/* --- Image Section --- */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-50 border-b border-gray-100">
          <img
            src={product.images?.[0]}
            alt={product.productName}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Sale Badge */}
          {hasDiscount && (
            <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md z-10">
              SALE
            </div>
          )}
        </div>

        {/* --- Product Info --- */}
        <div className="p-4 flex flex-col flex-1 justify-between">
          <div>
            <h2 className="text-gray-900 font-semibold text-base leading-snug line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
              {product.productName}
            </h2>
          </div>

          <div className="mt-3 pt-3 border-t border-dashed border-gray-200 flex flex-col items-start">
             <div className="flex items-center flex-wrap gap-2">
                <span className="text-lg font-bold text-gray-900">
                  <span className="text-xs font-medium text-gray-500 mr-1">LKR</span>
                  {product.lastPrice?.toFixed(2)}
                </span>
                
                {hasDiscount && (
                  <span className="text-gray-400 line-through text-xs">
                    LKR {product.price?.toFixed(2)}
                  </span>
                )}
             </div>
          </div>
        </div>

      </div>
    </Link>
  );
}

export default ProductCard;