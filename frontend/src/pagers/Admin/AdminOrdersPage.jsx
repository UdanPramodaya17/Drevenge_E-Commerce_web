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
  Calendar,
  Search,
  DollarSign,
  User,
  MapPin,
  Phone
} from "lucide-react";

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        // ✅ FIXED: Sort orders by Date (Newest first)
        const sortedOrders = res.data.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setOrders(sortedOrders);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch orders");
        setLoading(false);
      });
  };

  const handleStatusUpdate = (e, orderId, newStatus) => {
    e.stopPropagation(); // Prevent card from toggling when clicking select
    const token = localStorage.getItem("token");
    
    // Optimistic Update
    const oldOrders = [...orders];
    const updatedOrders = orders.map(o => 
      o.orderId === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);

    axios.put(
      `${import.meta.env.VITE_BACKEND_URL}/api/orders/${orderId}`,
      { orderId, status: newStatus },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(() => {
      toast.success(`Order #${orderId.substring(0,5)} updated to ${newStatus}`);
    })
    .catch(() => {
      toast.error("Failed to update status");
      setOrders(oldOrders); // Revert
    });
  };

  // --- Utilities ---
  const formatCurrency = (amount) => 
    new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', minimumFractionDigits: 2 }).format(amount);

  const formatDate = (dateString) => 
    new Date(dateString).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' });

  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case "preparing": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "shipped": return "bg-blue-100 text-blue-800 border-blue-200";
      case "delivered": return "bg-green-100 text-green-800 border-green-200";
      case "cancelled": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case "preparing": return <Clock size={16} />;
      case "shipped": return <Truck size={16} />;
      case "delivered": return <CheckCircle size={16} />;
      case "cancelled": return <XCircle size={16} />;
      default: return <Package size={16} />;
    }
  };

  // --- Filtering ---
  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === "All" || order.status.toLowerCase() === filterStatus.toLowerCase();
    const matchesSearch = order.orderId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalRevenue = orders.reduce((acc, order) => {
    return acc + order.orderedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, 0);


  if (loading) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
        <p className="text-gray-500 font-medium animate-pulse">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header & Stats */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Orders</h1>
            <p className="text-gray-500 mt-1">Manage all customer orders and statuses</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
             <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 flex-1 md:flex-none">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Package size={20} /></div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Total Orders</p>
                  <p className="text-xl font-bold text-gray-900">{orders.length}</p>
                </div>
             </div>
             <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 flex-1 md:flex-none">
                <div className="p-2 bg-green-50 rounded-lg text-green-600"><DollarSign size={20} /></div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Revenue</p>
                  <p className="text-xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Controls Toolbar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between gap-4 items-center">
          {/* Status Tabs */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {["All", "Preparing", "Shipped", "Delivered", "Cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  filterStatus === status
                    ? "bg-gray-900 text-white shadow-md"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search Order ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Orders List */}
        <div className="flex flex-col gap-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
              <p className="text-gray-400">No orders found matching your criteria.</p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const isExpanded = expandedOrder === order.orderId;
              const totalPrice = order.orderedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

              return (
                <div
                  key={order.orderId}
                  className={`bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${
                    isExpanded ? "shadow-lg ring-1 ring-blue-50" : "shadow-sm hover:shadow-md"
                  }`}
                >
                  {/* Card Header */}
                  <div
                    className="p-5 cursor-pointer select-none"
                    onClick={() => setExpandedOrder(isExpanded ? null : order.orderId)}
                  >
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                      
                      {/* Left: ID, Name, Date */}
                      <div className="flex flex-col gap-1 min-w-[200px]">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-lg text-gray-900">
                            #{order.orderId}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <User size={14} />
                          <span className="font-medium text-gray-700">{order.name}</span>
                          <span className="text-gray-300">|</span>
                          <Calendar size={14} />
                          {formatDate(order.date)}
                        </div>
                      </div>

                      {/* Middle: Status Selector */}
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        <div className={`relative flex items-center gap-2 px-3 py-1.5 rounded-full border ${getStatusStyles(order.status)}`}>
                           {getStatusIcon(order.status)}
                           <select 
                              value={order.status}
                              onChange={(e) => handleStatusUpdate(e, order.orderId, e.target.value)}
                              className="bg-transparent border-none outline-none text-sm font-semibold appearance-none cursor-pointer pr-4"
                           >
                              <option value="preparing">Preparing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                           </select>
                           <ChevronDown size={14} className="absolute right-2 pointer-events-none opacity-50"/>
                        </div>
                      </div>

                      {/* Right: Price & Chevron */}
                      <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-2 md:mt-0">
                        <div className="text-right">
                          <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Total</p>
                          <p className="font-bold text-lg text-gray-900">{formatCurrency(totalPrice)}</p>
                        </div>
                        <div className={`transform transition-transform duration-300 text-gray-400 ${isExpanded ? "rotate-180" : ""}`}>
                          <ChevronDown size={20} />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Expanded Details */}
                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden bg-gray-50/50 ${
                      isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="p-5 border-t border-gray-100">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        
                        {/* Delivery Info */}
                        <div className="space-y-4">
                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Customer Details</h3>
                          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm space-y-3">
                            <div className="flex items-start gap-3">
                              <User size={16} className="text-gray-400 mt-1" />
                              <div>
                                <p className="text-xs text-gray-500">Name</p>
                                <p className="text-sm font-medium text-gray-900">{order.name}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Phone size={16} className="text-gray-400 mt-1" />
                              <div>
                                <p className="text-xs text-gray-500">Phone</p>
                                <p className="text-sm font-medium text-gray-900">{order.phone}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <MapPin size={16} className="text-gray-400 mt-1" />
                              <div>
                                <p className="text-xs text-gray-500">Shipping Address</p>
                                <p className="text-sm font-medium text-gray-900 leading-relaxed">{order.address}</p>
                              </div>
                            </div>
                          </div>
                          
                          {/* Admin Note */}
                          {order.notes && (
                            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-sm text-yellow-800">
                              <span className="font-bold">Note:</span> {order.notes}
                            </div>
                          )}
                        </div>

                        {/* Order Items */}
                        <div className="md:col-span-2">
                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Ordered Items</h3>
                          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                            {order.orderedItems.map((item, idx) => (
                              <div 
                                key={idx} 
                                className={`flex items-center justify-between p-3 ${
                                  idx !== order.orderedItems.length - 1 ? 'border-b border-gray-100' : ''
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    {item.image ? (
                                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                    ) : (
                                      <div className="h-full w-full flex items-center justify-center text-gray-300"><Package size={16} /></div>
                                    )}
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                                    <p className="text-xs text-gray-500">Qty: {item.quantity} × {formatCurrency(item.price)}</p>
                                  </div>
                                </div>
                                <p className="text-sm font-bold text-gray-900">
                                  {formatCurrency(item.price * item.quantity)}
                                </p>
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 flex justify-end">
                              <div className="text-right">
                                  <span className="text-sm text-gray-500">Total Amount:</span>
                                  <span className="ml-2 text-xl font-bold text-blue-600">{formatCurrency(totalPrice)}</span>
                              </div>
                          </div>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminOrdersPage;