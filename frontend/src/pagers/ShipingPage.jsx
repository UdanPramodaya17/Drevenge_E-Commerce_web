// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import CartCard from "../components/CartCard";

// function ShippingPage() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const cart = location.state?.items || [];

//   const [total, setTotal] = useState(0);
//   const [labeledTotal, setLabeledTotal] = useState(0);

//   const [name, setName] = useState("");
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");

//   // 🔹 Redirect if cart is empty
//   useEffect(() => {
//     if (!cart || cart.length === 0) {
//       toast.error("No items received");
//       navigate("/cart");
//     }
//   }, [cart, navigate]);

//   // 🔹 Get order quote
//   useEffect(() => {
//     if (cart.length > 0) {
//       axios
//         .post(
//           import.meta.env.VITE_BACKEND_URL + "/api/orders/quote",
//           { orderedItems: cart }
//         )
//         .then((res) => {
//           setTotal(res.data.total || 0);
//           setLabeledTotal(res.data.labeledTotal || 0);
//         })
//         .catch(() => toast.error("Failed to calculate order"));
//     }
//   }, [cart]);

//   // 🔹 Create order
//   function createOrder() {
//     if (!name || !address || !phone) {
//       toast.error("Please fill all shipping details");
//       return;
//     }

//     if (!/^\d{10}$/.test(phone)) {
//       toast.error("Enter a valid phone number");
//       return;
//     }

//     const token = localStorage.getItem("token");
//     if (!token) {
//       toast.error("Please login to continue");
//       navigate("/login");
//       return;
//     }

//     axios
//       .post(
//         import.meta.env.VITE_BACKEND_URL + "/api/orders",
//         {
//           orderedItems: cart,
//           name,
//           address,
//           phone,
//         },
//         {
//           headers: {
//             Authorization: "Bearer " + token,
//           },
//         }
//       )
//       .then(() => {
//         toast.success("Order placed successfully 🎉");
//         navigate("/orders");
//       })
//       .catch(() => toast.error("Order failed"));
//   }

//   return (
//     <div className="w-full min-h-screen p-4 flex flex-col gap-6">
      
//       {/* 🛒 Cart Table */}
//       <div className="overflow-x-auto bg-white rounded-lg shadow">
//         <table className="w-full min-w-[600px] border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border p-2">Image</th>
//               <th className="border p-2">Product</th>
//               <th className="border p-2">ID</th>
//               <th className="border p-2">Qty</th>
//               <th className="border p-2">Price</th>
//               <th className="border p-2">Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {cart.map((item) => (
//               <CartCard
//                 key={item.productId}
//                 productId={item.productId}
//                 qty={item.quantity}
//               />
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* 📍 Shipping Form */}
//       <div className="bg-white p-4 rounded-lg shadow w-full md:w-[400px] ml-auto flex flex-col gap-3">
//         <h2 className="text-xl font-bold">Shipping Details</h2>

//         <input
//           type="text"
//           placeholder="Full Name"
//           className="border p-2 rounded"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <textarea
//           placeholder="Delivery Address"
//           className="border p-2 rounded"
//           value={address}
//           onChange={(e) => setAddress(e.target.value)}
//         />

//         <input
//           type="text"
//           placeholder="Phone Number"
//           className="border p-2 rounded"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//         />

//         {/* 💰 Summary */}
//         <div className="mt-2 text-sm">
//           <p>Total: LKR {labeledTotal.toFixed(2)}</p>
//           <p>Discount: LKR {(labeledTotal - total).toFixed(2)}</p>
//           <p className="font-bold text-lg">
//             Grand Total: LKR {total.toFixed(2)}
//           </p>
//         </div>

//         <button
//           onClick={createOrder}
//           className="bg-accent text-white p-3 rounded hover:bg-amber-600"
//         >
//           Place Order
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ShippingPage;


import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import CartCard from "../components/CartCard";
// 1. Import the removal function
import { removeOrderedItems } from "../utils/cartFunction"; 

function ShippingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve items passed from the Cart page
  const cart = location.state?.items || [];

  const [total, setTotal] = useState(0);
  const [labeledTotal, setLabeledTotal] = useState(0);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  // 🔹 Redirect if no items were passed
  useEffect(() => {
    if (!cart || cart.length === 0) {
      toast.error("No items to checkout");
      navigate("/cart");
    }
  }, [cart, navigate]);

  // 🔹 Get order quote from backend
  useEffect(() => {
    if (cart.length > 0) {
      axios
        .post(
          import.meta.env.VITE_BACKEND_URL + "/api/orders/quote",
          { orderedItems: cart }
        )
        .then((res) => {
          setTotal(res.data.total || 0);
          setLabeledTotal(res.data.labeledTotal || 0);
        })
        .catch(() => toast.error("Failed to calculate order price"));
    }
  }, [cart]);

  // 🔹 Create Order Logic
  function createOrder() {
    if (!name || !address || !phone) {
      toast.error("Please fill all shipping details");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      toast.error("Enter a valid 10-digit phone number");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to place an order");
      navigate("/login");
      return;
    }

    axios
      .post(
        import.meta.env.VITE_BACKEND_URL + "/api/orders",
        {
          orderedItems: cart,
          name,
          address,
          phone,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      )
      .then(() => {
        // 2. ✅ SUCCESS: Remove ONLY these items from the cart
        const orderedIds = cart.map((item) => item.productId);
        removeOrderedItems(orderedIds);

        toast.success("Order placed successfully 🎉");
        navigate("/orders");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Order failed, please try again");
      });
  }

  // Calculation for display
  const discountAmount = labeledTotal - total;

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="mb-8 text-center sm:text-left">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Checkout</h1>
            <p className="mt-2 text-sm text-gray-500">Please enter your shipping details to complete the order.</p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
            
            {/* --- LEFT COLUMN: Shipping Form --- */}
            <div className="lg:col-span-7">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-sm">1</span>
                        Shipping Information
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="e.g. John Doe"
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-colors border"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="text"
                                placeholder="e.g. 0771234567"
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-colors border"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                            <textarea
                                rows={3}
                                placeholder="Street address, City, Province"
                                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm py-3 px-4 bg-gray-50 focus:bg-white transition-colors border"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* --- RIGHT COLUMN: Order Summary (Sticky) --- */}
            <div className="lg:col-span-5 mt-8 lg:mt-0 lg:sticky lg:top-8">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    
                    {/* Header */}
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                           <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 text-sm">2</span>
                           Order Summary
                        </h2>
                    </div>

                    {/* Items List - ✅ FIXED: Removed <table>, changed to <div> */}
                    <div className="p-6 max-h-[300px] overflow-y-auto scrollbar-thin">
                        <div className="divide-y divide-gray-100">
                            {cart.map((item) => (
                                <div key={item.productId}>
                                    <CartCard
                                        productId={item.productId}
                                        qty={item.quantity}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-3">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>LKR {labeledTotal.toFixed(2)}</span>
                        </div>
                        
                        {discountAmount > 0 && (
                            <div className="flex justify-between text-sm text-green-600 font-medium">
                                <span>Discount</span>
                                <span>- LKR {discountAmount.toFixed(2)}</span>
                            </div>
                        )}

                        <div className="pt-4 mt-4 border-t border-gray-200 flex justify-between items-end">
                            <span className="text-base font-bold text-gray-900">Total Amount</span>
                            <span className="text-2xl font-extrabold text-gray-900">LKR {total.toFixed(2)}</span>
                        </div>

                        {/* Place Order Button */}
                        <button
                            onClick={createOrder}
                            className="w-full mt-6 bg-black text-white py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-gray-800 hover:shadow-lg transition-all duration-300 transform active:scale-95"
                        >
                            Place Order
                        </button>

                        <div className="text-center mt-4">
                            <p className="text-xs text-gray-400 flex justify-center items-center gap-1">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                Secure Encrypted Transaction
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}

export default ShippingPage;