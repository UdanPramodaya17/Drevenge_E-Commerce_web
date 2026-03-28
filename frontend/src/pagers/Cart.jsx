// import React, { useEffect, useState } from "react";
// import { loadCart } from "../utils/cartFunction";
// import CartCard from "../components/CartCard";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Cart() {
//     const [cart, setCart] = useState([]);
//     const [total, setTotal] = useState(0);
//     const [labeledTotal, setLabeledTotal] = useState(0);

//     const navigate = useNavigate();

//     useEffect(() => {
//         const items = loadCart();
//         setCart(items);

//         if (items.length > 0) {
//             axios
//                 .post(
//                     import.meta.env.VITE_BACKEND_URL + "/api/orders/quote",
//                     { orderedItems: items }
//                 )
//                 .then((res) => {
//                     setTotal(res.data.total || 0);
//                     setLabeledTotal(res.data.labeledTotal || 0);
//                 })
//                 .catch((err) => console.error(err));
//         } else {
//             setTotal(0);
//             setLabeledTotal(0);
//         }
//     }, []);

//     function onOrderCheckout() {
//         navigate("/shipping", {
//             state: {
//                 items: cart, // ✅ correct
//             },
//         });
//     }

//     return (
//         <div className="w-full min-h-screen p-4 flex flex-col gap-6">

//             {/* Cart Table */}
//             <div className="w-full overflow-x-auto bg-white rounded-lg shadow">
//                 <table className="w-full min-w-[600px] border border-gray-300">
//                     <thead className="bg-gray-100">
//                         <tr>
//                             <th className="border p-2">Image</th>
//                             <th className="border p-2">Product Name</th>
//                             <th className="border p-2">Product ID</th>
//                             <th className="border p-2">Quantity</th>
//                             <th className="border p-2">Price</th>
//                             <th className="border p-2">Total</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {cart.length === 0 ? (
//                             <tr>
//                                 <td colSpan="6" className="text-center p-4">
//                                     Your cart is empty
//                                 </td>
//                             </tr>
//                         ) : (
//                             cart.map((item) => (
//                                 <CartCard
//                                     key={item.productId}
//                                     productId={item.productId}
//                                     qty={item.quantity}
//                                 />
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Summary */}
//             <div className="w-full md:w-[300px] ml-auto bg-white p-4 rounded-lg shadow flex flex-col gap-2">
//                 <h1 className="text-xl font-bold text-accent">
//                     Total: LKR {Number(labeledTotal).toFixed(2)}
//                 </h1>

//                 <h1 className="text-xl font-bold text-accent">
//                     Discount: LKR {Number(labeledTotal - total).toFixed(2)}
//                 </h1>

//                 <h1 className="text-xl font-bold text-accent">
//                     Grand Total: LKR {Number(total).toFixed(2)}
//                 </h1>

//                 <button
//                     onClick={onOrderCheckout}
//                     disabled={cart.length === 0}
//                     className="bg-accent text-white hover:bg-amber-600 p-3 rounded-lg w-full mt-2 disabled:opacity-50"
//                 >
//                     Checkout
//                 </button>
//             </div>
//         </div>
//     );
// }

// export default Cart;


import React, { useEffect, useState } from "react";
import { loadCart } from "../utils/cartFunction";
import CartCard from "../components/CartCard";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CheckSquare, Square, Trash2 } from "lucide-react"; // Import icons

function Cart() {
  const [cart, setCart] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]); // 🔹 Track selected items
  const [total, setTotal] = useState(0);
  const [labeledTotal, setLabeledTotal] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const navigate = useNavigate();

  // 1. Load Cart & Default Select All
  useEffect(() => {
    const items = loadCart();
    setCart(items);
    // By default, select all items
    setSelectedIds(items.map((item) => item.productId));
    setIsLoaded(true);
  }, []);

  // 2. Calculate Totals whenever Selection Changes
  useEffect(() => {
    if (!isLoaded) return;

    // Filter cart based on selection
    const selectedItems = cart.filter((item) => selectedIds.includes(item.productId));

    if (selectedItems.length > 0) {
      axios
        .post(import.meta.env.VITE_BACKEND_URL + "/api/orders/quote", {
          orderedItems: selectedItems,
        })
        .then((res) => {
          setTotal(res.data.total || 0);
          setLabeledTotal(res.data.labeledTotal || 0);
        })
        .catch((err) => console.error(err));
    } else {
      setTotal(0);
      setLabeledTotal(0);
    }
  }, [selectedIds, cart, isLoaded]);

  // 🔹 Toggle Single Item
  const toggleSelection = (productId) => {
    if (selectedIds.includes(productId)) {
      setSelectedIds(selectedIds.filter((id) => id !== productId));
    } else {
      setSelectedIds([...selectedIds, productId]);
    }
  };

  // 🔹 Toggle All Items
  const toggleSelectAll = () => {
    if (selectedIds.length === cart.length) {
      setSelectedIds([]); // Deselect all
    } else {
      setSelectedIds(cart.map((item) => item.productId)); // Select all
    }
  };

  // 🔹 Handle Checkout
  function onOrderCheckout() {
    // Get full object details of selected items
    const selectedItemsToCheckout = cart.filter((item) => 
        selectedIds.includes(item.productId)
    );

    if (selectedItemsToCheckout.length === 0) return;

    navigate("/shipping", {
      state: {
        items: selectedItemsToCheckout, // Only pass selected items
      },
    });
  }

  const discountAmount = labeledTotal - total;

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">
          Shopping Cart
        </h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          
          {/* --- LEFT: Cart Items --- */}
          <div className="lg:col-span-8">
            {cart.length === 0 ? (
               <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
                  <h2 className="text-xl font-bold text-gray-900">Your cart is empty</h2>
                  <p className="text-gray-500">Looks like you haven't added anything yet.</p>
               </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                
                {/* 🔹 Select All Header */}
                <div className="flex items-center p-4 border-b border-gray-100 bg-gray-50/50">
                  <button 
                    onClick={toggleSelectAll} 
                    className="flex items-center gap-3 text-sm font-semibold text-gray-600 hover:text-black transition-colors"
                  >
                    {selectedIds.length === cart.length && cart.length > 0 ? (
                      <CheckSquare className="w-5 h-5 text-black" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-400" />
                    )}
                    <span>{selectedIds.length === cart.length ? "Deselect All" : "Select All"}</span>
                  </button>
                  <span className="ml-auto text-xs font-medium text-gray-400">
                    {selectedIds.length} items selected
                  </span>
                </div>

                {/* Items List */}
                <table className="w-full">
                  <tbody className="divide-y divide-gray-100">
                    {cart.map((item) => (
                      <tr key={item.productId} className={selectedIds.includes(item.productId) ? "bg-white" : "bg-gray-50/30 opacity-60"}>
                        {/* Checkbox Column */}
                        <td className="pl-4 py-4 w-10 align-middle">
                            <button onClick={() => toggleSelection(item.productId)}>
                                {selectedIds.includes(item.productId) ? (
                                    <CheckSquare className="w-5 h-5 text-black" />
                                ) : (
                                    <Square className="w-5 h-5 text-gray-300 hover:text-gray-500" />
                                )}
                            </button>
                        </td>
                        {/* Cart Item Component (Wrapper) */}
                        <td className="pr-4 py-0">
                             <CartCard
                                productId={item.productId}
                                qty={item.quantity}
                              />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* --- RIGHT: Summary --- */}
          <div className="lg:col-span-4 mt-8 lg:mt-0 lg:sticky lg:top-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-gray-600">
                  <span>Selected Items</span>
                  <span className="font-medium">{selectedIds.length}</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">LKR {Number(labeledTotal).toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between items-center text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">- LKR {Number(discountAmount).toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-end">
                  <span className="text-base font-bold text-gray-900">Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-gray-900 block">
                      LKR {Number(total).toFixed(2)}
                    </span>
                    <span className="text-xs text-gray-500 font-normal">Including VAT</span>
                  </div>
                </div>
              </div>

              <button
                onClick={onOrderCheckout}
                disabled={selectedIds.length === 0}
                className="w-full mt-8 bg-black text-white py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-gray-800 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                Checkout ({selectedIds.length})
              </button>

              <div className="mt-6 text-center">
                 <p className="text-xs text-gray-400">Secure Checkout</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;