

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/auth/signup", formData);
      alert("Signup successful ✅");
      navigate("/login");
    } catch (error) {
      alert("Signup failed ❌");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex justify-center items-center px-4 py-12 relative overflow-hidden">

      {/* Background glows */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-[120px]"></div>

      {/* Signup Card */}
      <div className="relative bg-gray-900/90 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-gray-700 w-full max-w-md animate-fadeIn text-gray-100">
        
        <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text mb-3">
          Join ARIVOX
        </h2>

        <p className="text-center text-gray-300 mb-6 text-lg">
          Your voice, your vision, your victory.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name */}
          <div>
            <label className="text-gray-200 font-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
              className="w-full mt-2 p-3 border rounded-xl bg-gray-800/70 text-gray-100 focus:ring-2 focus:ring-purple-500 outline-none shadow"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-200 font-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full mt-2 p-3 border rounded-xl bg-gray-800/70 text-gray-100 focus:ring-2 focus:ring-purple-500 outline-none shadow"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-200 font-semibold">Password</label>
            <input
              type="password"
              name="password"
              required
              onChange={handleChange}
              className="w-full mt-2 p-3 border rounded-xl bg-gray-800/70 text-gray-100 focus:ring-2 focus:ring-purple-500 outline-none shadow"
              placeholder="Enter a secure password"
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-gray-200 font-semibold">Role</label>
            <select
              name="role"
              onChange={handleChange}
              className="w-full mt-2 p-3 border rounded-xl bg-gray-800/70 text-gray-100 focus:ring-2 focus:ring-purple-500 outline-none shadow"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 active:scale-95 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-300 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-purple-400 font-semibold hover:underline">
            Login
          </a>
        </p>
      </div>

      {/* Fade Animation */}
      <style>
        {`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out; }
        `}
      </style>
    </div>
  );
}

