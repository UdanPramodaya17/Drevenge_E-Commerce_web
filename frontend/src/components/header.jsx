// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'   
// import { HiMenu, HiX } from 'react-icons/hi'

// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false)

//   return (
//     <header className="bg-white w-full shadow-md fixed top-0 left-0 z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4 md:px-8">

//         {/* Logo */}
//         <Link to="/">
//           <img 
//             src="/logo.png" 
//             className="w-28 h-28 md:w-36 md:h-36 object-contain"
//             alt="logo"
//           />
//         </Link>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex gap-6 items-center">
//           <Link to="/" className="text-accent font-bold text-lg hover:border-b border-b-accent">
//             Home
//           </Link>
//           <Link to="/products" className="text-accent font-bold text-lg hover:border-b border-b-accent">
//             Products
//           </Link>
//           <Link to="/about" className="text-accent font-bold text-lg hover:border-b border-b-accent">
//             About
//           </Link>
//           <Link to="/contact" className="text-accent font-bold text-lg hover:border-b border-b-accent">
//             Contact
//           </Link>
//           <Link to="/cart" className="text-accent font-bold text-lg hover:border-b border-b-accent">
//             Cart
//           </Link>
//         </nav>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden flex items-center">
//           <button onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white shadow-lg w-full px-4 py-4 flex flex-col gap-4 absolute top-16 left-0">
//           <Link onClick={() => setIsOpen(false)} to="/" className="text-accent font-bold text-lg">
//             Home
//           </Link>
//           <Link onClick={() => setIsOpen(false)} to="/products" className="text-accent font-bold text-lg">
//             Products
//           </Link>
//           <Link onClick={() => setIsOpen(false)} to="/about" className="text-accent font-bold text-lg">
//             About
//           </Link>
//           <Link onClick={() => setIsOpen(false)} to="/contact" className="text-accent font-bold text-lg">
//             Contact
//           </Link>
//           <Link onClick={() => setIsOpen(false)} to="/cart" className="text-accent font-bold text-lg">
//             Cart
//           </Link>
//         </div>
//       )}
//     </header>
//   )
// }

// export default Header



import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiMenu, HiX, HiShoppingBag, HiUser, HiLogout, HiClipboardList } from 'react-icons/hi';
import toast from 'react-hot-toast';


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false); // For Profile Dropdown
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();
  const location = useLocation(); // To re-check login status on route change
  const profileRef = useRef(null);

  // 1. Check Login Status whenever location changes (e.g. after login/logout)
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
    setIsOpen(false); // Close mobile menu on route change
    setIsProfileOpen(false); // Close profile dropdown on route change
  }, [location]);

  // 2. Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 3. Logout Function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // Clear user data if you store it
    setIsLoggedIn(false);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <header className="bg-white/95 backdrop-blur-md w-full border-b border-gray-100 fixed top-0 left-0 z-50 transition-all duration-300">

      <div className="max-w-7xl mx-auto flex justify-between items-center h-20 px-6 md:px-10">

        {/* --- Logo --- */}
        <Link to="/" className="flex-shrink-0">
          <img
            src="./lg.png"
            className="h-10 w-auto object-contain hover:opacity-80 transition-opacity"
            alt="logo"
          />
        </Link>

        {/* --- Desktop Menu --- */}
        <nav className="hidden md:flex gap-8 items-center">
          {['Home', 'Products', 'About', 'Contact'].map((item) => (
            <Link
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="text-gray-600 font-medium text-[15px] hover:text-black transition-colors duration-200"
            >
              {item}
            </Link>
          ))}

          {/* Separator Line */}
          <div className="h-6 w-px bg-gray-300 mx-2"></div>

          {/* --- Cart Icon --- */}
          <Link to="/cart" className="relative group p-2 text-gray-600 hover:text-black transition-colors">
            <HiShoppingBag size={24} />
          </Link>

          {/* --- Profile / Login Section --- */}
          {isLoggedIn ? (
            <div className="relative" ref={profileRef}>
              {/* Profile Icon Trigger */}
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="p-2 rounded-full hover:bg-gray-100 transition-all text-gray-600 hover:text-black focus:outline-none"
              >
                <HiUser size={24} />
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden animate-fade-in-up">
                  <Link to="/orders" className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <HiClipboardList size={18} /> My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <HiLogout size={18} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
            >
              Login
            </Link>
          )}

        </nav>

        {/* --- Mobile Menu Button --- */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/cart" className="text-gray-600 hover:text-black">
            <HiShoppingBag size={24} />
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
          >
            {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* --- Mobile Menu (Dropdown) --- */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="flex flex-col px-6 py-6 space-y-4">
          <Link to="/" className="text-gray-600 font-medium text-lg hover:text-black hover:pl-2 transition-all">Home</Link>
          <Link to="/products" className="text-gray-600 font-medium text-lg hover:text-black hover:pl-2 transition-all">Products</Link>
          <Link to="/about" className="text-gray-600 font-medium text-lg hover:text-black hover:pl-2 transition-all">About</Link>
          <Link to="/contact" className="text-gray-600 font-medium text-lg hover:text-black hover:pl-2 transition-all">Contact</Link>

          <hr className="border-gray-100 my-2" />

          {/* Mobile Login / Profile Logic */}
          {isLoggedIn ? (
            <>
              <Link to="/orders" className="flex items-center gap-3 text-gray-800 font-medium text-lg hover:text-black transition-colors">
                <HiClipboardList size={20} /> My Orders
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-3 text-red-600 font-medium text-lg hover:text-red-700 transition-colors text-left">
                <HiLogout size={20} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="flex items-center gap-3 text-gray-800 font-medium text-lg hover:text-black transition-colors">
              <HiUser size={20} /> Login / Sign Up
            </Link>
          )}
        </div>
      </div>

    </header>
  )
}

export default Header;