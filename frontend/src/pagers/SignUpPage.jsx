import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate();

  // Handle Standard Email/Password Signup
  const handleSignUp = () => {
    // Basic client-side validation
    if (!firstName || !lastName || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    axios.post(import.meta.env.VITE_BACKEND_URL + "/api/user", {
      firstName,
      lastName,
      email,
      password,
      type: "customer" // Explicitly setting type to customer to bypass admin check
    })
    .then((res) => {
      // Your backend returns { message: "User Created" } on success
      if (res.data.message === "User Created") {
        toast.success("Account created successfully! Please login.");
        navigate("/login");
      } else {
        toast.error(res.data.message || "Signup failed");
      }
    })
    .catch((err) => {
      console.error(err);
      // Handle specific error message from backend if available
      const errorMessage = err.response?.data?.message || "Signup failed. Please try again.";
      toast.error(errorMessage);
    });
  };

  // Reuse Google Login logic (Backend handles creation automatically)
  const handleGoogleLogin = async (credentialResponse) => {
    const token = credentialResponse.credential;
    try {
      const res = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/user/google",
        { token }
      );

      if (res.data.user && res.data.token) {
        localStorage.setItem("token", res.data.token);
        toast.success("Account created & Logged in!");
        
        if (res.data.user.type === "admin") {
          window.location.href = "/admin";
        } else {
          window.location.href = "/";
        }
      }
    } catch (err) {
      console.error("Google signup error:", err);
      toast.error("Google signup failed");
    }
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-slate-200 px-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6 flex flex-col items-center gap-4">
        
        {/* Logo */}
        <img src="/lg.png" className="w-20 h-20 object-contain" alt="logo" />
        <h1 className="text-2xl font-bold text-slate-700">Create Account</h1>

        {/* Name Fields (Side by Side) */}
        <div className="flex w-full gap-2">
          <div className="w-1/2">
            <label className="text-gray-700 font-medium text-sm">First Name</label>
            <input
              className="w-full p-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              type="text"
            />
          </div>
          <div className="w-1/2">
            <label className="text-gray-700 font-medium text-sm">Last Name</label>
            <input
              className="w-full p-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              type="text"
            />
          </div>
        </div>

        {/* Email */}
        <div className="w-full">
          <label className="text-gray-700 font-medium text-sm">Email</label>
          <input
            className="w-full p-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
        </div>

        {/* Password */}
        <div className="w-full">
          <label className="text-gray-700 font-medium text-sm">Password</label>
          <input
            className="w-full p-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
        </div>

        {/* Signup Button */}
        <button
          className="w-full bg-blue-600 text-white py-2 rounded-md mt-2 hover:bg-blue-700 transition font-semibold"
          onClick={handleSignUp}
        >
          SIGN UP
        </button>

        <div className="w-full flex items-center justify-between px-1">
           <hr className="w-[40%] border-gray-300" />
           <span className="text-gray-400 text-sm">OR</span>
           <hr className="w-[40%] border-gray-300" />
        </div>

        {/* Google Signup */}
        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => toast.error("Google signup failed")}
          text="signup_with" 
        />

        {/* Login Link */}
        <p className="text-sm text-gray-600 mt-2">
          Already have an account?
          <Link to="/login" className="text-blue-600 ml-1 hover:underline font-medium">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default SignUpPage;