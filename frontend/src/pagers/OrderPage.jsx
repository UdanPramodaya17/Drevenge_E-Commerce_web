// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { 
//   Package, 
//   Truck, 
//   CheckCircle, 
//   Clock, 
//   XCircle, 
//   ChevronDown, 
//   MapPin, 
//   Phone, 
//   User, 
//   Calendar,
//   ShoppingBag 
// } from "lucide-react";

// function OrderPage() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [expandedOrder, setExpandedOrder] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       toast.error("Please login to view orders");
//       setLoading(false);
//       return;
//     }

//     axios
//       .get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         // ✅ FIXED: Sort orders by Date (Newest first)
//         const sortedOrders = res.data.sort(
//           (a, b) => new Date(b.date) - new Date(a.date)
//         );
//         setOrders(sortedOrders);
//         setLoading(false);
//       })
//       .catch(() => {
//         toast.error("Failed to fetch orders. Please try again.");
//         setLoading(false);
//       });
//   }, []);

//   // Utility: Format Currency
//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-LK', {
//       style: 'currency',
//       currency: 'LKR',
//       minimumFractionDigits: 2
//     }).format(amount);
//   };

//   // Utility: Format Date
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   // Utility: Get Status Styles & Icon
//   const getStatusConfig = (status) => {
//     switch (status.toLowerCase()) {
//       case "preparing": 
//         return { color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: <Clock size={16} /> };
//       case "shipped": 
//         return { color: "bg-blue-100 text-blue-700 border-blue-200", icon: <Truck size={16} /> };
//       case "delivered": 
//         return { color: "bg-green-100 text-green-700 border-green-200", icon: <CheckCircle size={16} /> };
//       case "cancelled": 
//         return { color: "bg-red-100 text-red-700 border-red-200", icon: <XCircle size={16} /> };
//       default: 
//         return { color: "bg-gray-100 text-gray-700 border-gray-200", icon: <Package size={16} /> };
//     }
//   };

//   if (loading) {
//     return (
//       <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 gap-4">
//         <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
//         <p className="text-gray-500 font-medium animate-pulse">Loading your orders...</p>
//       </div>
//     );
//   }

//   if (orders.length === 0) {
//     return (
//       <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 text-center p-4">
//         <div className="bg-white p-6 rounded-full shadow-sm mb-4">
//           <ShoppingBag size={48} className="text-gray-300" />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders yet</h2>
//         <p className="text-gray-500 max-w-md">Looks like you haven't placed any orders yet. Start shopping to fill this page!</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
//       <div className="max-w-5xl mx-auto">
        
//         {/* Page Header */}
//         <div className="flex items-center justify-between mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
//             <p className="text-gray-500 mt-1">Manage and track your recent purchases</p>
//           </div>
//           <div className="hidden sm:block text-sm text-gray-400 bg-white px-4 py-2 rounded-lg border shadow-sm">
//             Total Orders: <span className="font-bold text-gray-800">{orders.length}</span>
//           </div>
//         </div>

//         {/* Order List */}
//         <div className="flex flex-col gap-5">
//           {orders.map((order) => {
//             const isExpanded = expandedOrder === order.orderId;
//             const statusConfig = getStatusConfig(order.status);
//             const totalPrice = order.orderedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

//             return (
//               <div
//                 key={order.orderId}
//                 className={`bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${
//                   isExpanded ? "shadow-lg ring-1 ring-blue-50" : "shadow-sm hover:shadow-md"
//                 }`}
//               >
//                 {/* Card Header (Always Visible) */}
//                 <div
//                   className="p-5 sm:p-6 cursor-pointer select-none"
//                   onClick={() => setExpandedOrder(isExpanded ? null : order.orderId)}
//                 >
//                   <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    
//                     {/* ID & Date */}
//                     <div className="flex flex-col gap-1">
//                       <div className="flex items-center gap-3">
//                         <span className="font-bold text-lg text-gray-900">
//                           #{order.orderId.substring(0, 8).toUpperCase()}
//                         </span>
//                         <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusConfig.color}`}>
//                           {statusConfig.icon}
//                           {order.status}
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-2 text-sm text-gray-500">
//                         <Calendar size={14} />
//                         {formatDate(order.date)}
//                       </div>
//                     </div>

//                     {/* Price & Toggle */}
//                     <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
//                       <div className="text-right">
//                         <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Total Amount</p>
//                         <p className="font-bold text-xl text-blue-600">{formatCurrency(totalPrice)}</p>
//                       </div>
//                       <div className={`transform transition-transform duration-300 text-gray-400 ${isExpanded ? "rotate-180" : ""}`}>
//                         <ChevronDown size={24} />
//                       </div>
//                     </div>

//                   </div>
//                 </div>

//                 {/* Expanded Details Section */}
//                 <div 
//                   className={`transition-all duration-300 ease-in-out overflow-hidden bg-gray-50/50 ${
//                     isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
//                   }`}
//                 >
//                   <div className="p-5 sm:p-6 border-t border-gray-100">
                    
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
//                       {/* Shipping Info Block */}
//                       <div className="md:col-span-1 space-y-4">
//                         <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Delivery Details</h3>
                        
//                         <div className="flex items-start gap-3">
//                           <User size={18} className="text-gray-400 mt-0.5" />
//                           <div>
//                             <p className="text-xs text-gray-500">Customer</p>
//                             <p className="text-sm font-medium text-gray-800">{order.name}</p>
//                           </div>
//                         </div>

//                         <div className="flex items-start gap-3">
//                           <Phone size={18} className="text-gray-400 mt-0.5" />
//                           <div>
//                             <p className="text-xs text-gray-500">Phone</p>
//                             <p className="text-sm font-medium text-gray-800">{order.phone}</p>
//                           </div>
//                         </div>

//                         <div className="flex items-start gap-3">
//                           <MapPin size={18} className="text-gray-400 mt-0.5" />
//                           <div>
//                             <p className="text-xs text-gray-500">Address</p>
//                             <p className="text-sm font-medium text-gray-800 leading-relaxed">{order.address}</p>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Items List Block */}
//                       <div className="md:col-span-2">
//                         <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Order Items</h3>
//                         <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
//                           {order.orderedItems.map((item, idx) => (
//                             <div 
//                               key={idx} 
//                               className={`flex items-center justify-between p-4 ${
//                                 idx !== order.orderedItems.length - 1 ? 'border-b border-gray-100' : ''
//                               }`}
//                             >
//                               <div className="flex items-center gap-4">
//                                 <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
//                                   {item.image ? (
//                                     <img
//                                       src={item.image}
//                                       alt={item.name}
//                                       className="h-full w-full object-cover object-center"
//                                     />
//                                   ) : (
//                                     <div className="h-full w-full flex items-center justify-center text-gray-300">
//                                       <Package size={24} />
//                                     </div>
//                                   )}
//                                 </div>
//                                 <div>
//                                   <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
//                                   <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
//                                 </div>
//                               </div>
//                               <p className="text-sm font-bold text-gray-900">
//                                 {formatCurrency(item.price * item.quantity)}
//                               </p>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default OrderPage;


import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  XCircle, 
  ChevronDown, 
  MapPin, 
  Phone, 
  User, 
  Calendar,
  ShoppingBag 
} from "lucide-react";

function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to view orders");
      setLoading(false);
      return;
    }

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const sortedOrders = res.data.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setOrders(sortedOrders);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch orders. Please try again.");
        setLoading(false);
      });
  }, []);

  // Utility: Format Currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Utility: Format Date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Utility: Get Status Styles (Updated for Professional Look)
  const getStatusConfig = (status) => {
    switch (status.toLowerCase()) {
      case "preparing": 
        return { 
            className: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20", 
            icon: <Clock size={14} className="mr-1.5" />,
            label: "Processing"
        };
      case "shipped": 
        return { 
            className: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-700/10", 
            icon: <Truck size={14} className="mr-1.5" />,
            label: "Shipped"
        };
      case "delivered": 
        return { 
            className: "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20", 
            icon: <CheckCircle size={14} className="mr-1.5" />,
            label: "Delivered"
        };
      case "cancelled": 
        return { 
            className: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/10", 
            icon: <XCircle size={14} className="mr-1.5" />,
            label: "Cancelled"
        };
      default: 
        return { 
            className: "bg-gray-50 text-gray-600 ring-1 ring-inset ring-gray-500/10", 
            icon: <Package size={14} className="mr-1.5" />,
            label: status
        };
    }
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-[3px] border-gray-200 border-t-black"></div>
        <p className="text-gray-500 text-sm font-medium animate-pulse">Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 p-4">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-center max-w-md">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag size={24} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">No past orders</h2>
          <p className="text-gray-500 text-sm leading-relaxed">You haven't placed any orders yet. Once you do, track them here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex items-end justify-between">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Order History</h1>
                <p className="text-gray-500 mt-2 text-sm">Track and manage your recent purchases.</p>
            </div>
            <div className="hidden sm:block text-xs font-medium text-gray-500 bg-white px-3 py-1.5 rounded-md border border-gray-200 shadow-sm">
                Showing {orders.length} orders
            </div>
        </div>

        {/* Orders Stack */}
        <div className="space-y-6">
          {orders.map((order) => {
            const isExpanded = expandedOrder === order.orderId;
            const status = getStatusConfig(order.status);
            const totalPrice = order.orderedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

            return (
              <div
                key={order.orderId}
                className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${
                  isExpanded ? "border-gray-300 shadow-md" : "border-gray-200 shadow-sm hover:border-gray-300"
                }`}
              >
                {/* --- Main Row (Clickable) --- */}
                <div
                  className="p-6 cursor-pointer group"
                  onClick={() => setExpandedOrder(isExpanded ? null : order.orderId)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-0">
                    
                    {/* Left: ID & Status */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Order ID</span>
                            <span className="text-lg font-bold text-gray-900 font-mono">
                                #{order.orderId.substring(0, 8).toUpperCase()}
                            </span>
                        </div>
                        
                        <div className="hidden sm:block h-8 w-px bg-gray-200"></div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Date Placed</span>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                                <Calendar size={14} className="text-gray-400" />
                                {formatDate(order.date)}
                            </div>
                        </div>

                        <div className="hidden sm:block h-8 w-px bg-gray-200"></div>

                        <div className="mt-1 sm:mt-0">
                             <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${status.className}`}>
                                {status.icon}
                                {status.label}
                            </span>
                        </div>
                    </div>

                    {/* Right: Price & Chevron */}
                    <div className="flex items-center justify-between lg:justify-end gap-8 w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-none border-gray-100">
                        <div className="text-left lg:text-right">
                             <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total</p>
                             <p className="text-lg font-bold text-gray-900">{formatCurrency(totalPrice)}</p>
                        </div>
                        <div className={`p-2 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-all duration-300 ${isExpanded ? "rotate-180 bg-gray-100" : ""}`}>
                            <ChevronDown size={20} className="text-gray-600" />
                        </div>
                    </div>

                  </div>
                </div>

                {/* --- Expanded Details --- */}
                <div 
                  className={`transition-[max-height] duration-500 ease-in-out overflow-hidden bg-gray-50/30 ${
                    isExpanded ? "max-h-[1500px] border-t border-gray-100" : "max-h-0"
                  }`}
                >
                  <div className="p-6 lg:p-8">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-12">
                        
                        {/* Shipping Info (Sidebar style) */}
                        <div className="lg:col-span-4 space-y-8 mb-8 lg:mb-0 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-8">
                            <div>
                                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-6">Customer Details</h4>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="mt-0.5 p-2 bg-white rounded border border-gray-200 text-gray-500"><User size={16} /></div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-0.5">Contact Info</p>
                                            <p className="text-sm font-semibold text-gray-900">{order.name}</p>
                                            <p className="text-sm text-gray-600">{order.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="mt-0.5 p-2 bg-white rounded border border-gray-200 text-gray-500"><MapPin size={16} /></div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-0.5">Shipping Address</p>
                                            <p className="text-sm text-gray-800 leading-relaxed">{order.address}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Items List (Table style) */}
                        <div className="lg:col-span-8">
                            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-6">Items Ordered</h4>
                            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                                {order.orderedItems.map((item, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`flex items-center p-4 gap-4 ${idx !== order.orderedItems.length - 1 ? 'border-b border-gray-100' : ''}`}
                                    >
                                        {/* Image */}
                                        <div className="h-16 w-16 flex-shrink-0 rounded-lg border border-gray-100 bg-gray-50 overflow-hidden relative group">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            ) : (
                                                <div className="h-full w-full flex items-center justify-center text-gray-300">
                                                    <Package size={20} />
                                                </div>
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                                            <p className="text-xs text-gray-500 mt-1">Quantity: {item.quantity}</p>
                                        </div>

                                        {/* Total */}
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900">{formatCurrency(item.price * item.quantity)}</p>
                                            <p className="text-[10px] text-gray-400 mt-0.5">{formatCurrency(item.price)} each</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Footer inside expanded view */}
                            <div className="mt-6 flex justify-end">
                                <div className="text-right">
                                    <p className="text-xs text-gray-500">Paid via Cash on Delivery</p>
                                </div>
                            </div>
                        </div>

                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default OrderPage;