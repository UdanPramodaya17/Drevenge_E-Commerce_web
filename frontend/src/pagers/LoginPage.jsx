import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from "react-router-dom";


const LoginPage = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleGoogleLogin = async (credentialResponse) => {
    const token = credentialResponse.credential; // Google id_token
    try {
      const res = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/user/google",
        { token }
      );

      console.log("Backend response:", res.data);

      if (res.data.user && res.data.token) {
        // Store JWT token
        localStorage.setItem("token", res.data.token);
        toast.success("Login successful");

        // Redirect based on user type
        if (res.data.user.type === "admin") {
          window.location.href = "/admin";
        } else {
          window.location.href = "/";
        }
      } else {
        toast.error("Google login failed");
      }
    } catch (err) {
      console.error("Google login API error:", err);
      toast.error("Login failed");
    }
  };
// axios.post(import.meta.env.VITE_BACKEND_URL+"api/user/google",{
//   token :res.access_token
// }).then((res)=>{
//   if (res.data.message=="User Created") {
//     toast.success("Your accout is crated now you can login via google..!")
    
//   }else{
//     localStorage.setItem("token",res.data.token)
//     if (res.data.user.type=="admin") {
//       window.location.href="/admin"
      
//     }else{
//       window.location.href ="/"
//     }
//   }
// })

  function login() {
    axios.post(import.meta.env.VITE_BACKEND_URL + "/api/user/login", {
      email,
      password
    })
      .then((res) => {

        if (res.data.user == null) {
          toast.error(res.data.message);
          return;
        }

        toast.success("Login Success");
        localStorage.setItem("token", res.data.token);

        if (res.data.user.type === "admin") {
          window.location.href = "/admin";
        } else {
          window.location.href = "/";
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Login failed");
      });
  }

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-slate-200 px-4">

      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6 flex flex-col items-center gap-4">

        {/* Logo */}
        <img src="/lg.png" className="w-24 h-24 object-contain" alt="logo" />

        {/* Email */}
        <div className="w-full">
          <label className="text-gray-700 font-medium">Email</label>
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
          <label className="text-gray-700 font-medium">Password</label>
          <input
            className="w-full p-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
        </div>

        {/* Login Button */}
        <button
          className="w-full bg-blue-600 text-white py-2 rounded-md mt-2 hover:bg-blue-700 transition"
          onClick={login}
        >
          LOGIN
        </button>

         {/* Google Login */}
       {/* Google Login */}
        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => toast.error("Google login failed")}
        />

        {/* Optional sign up link */}
        <p className="text-sm text-gray-600">
          Don’t have an account?
          <Link to="/signup" className="text-blue-600 ml-1 hover:underline">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
