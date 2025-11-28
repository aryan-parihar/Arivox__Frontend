

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5001/api/auth/login", formData);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert("Login Successful ✅");

      const { role } = response.data.user;
      navigate(role === "admin" ? "/admin" : "/courses");
    } catch (error) {
      alert("Invalid email or password ❌");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex justify-center items-center px-4 py-10 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Login Box - Dark Mode */}
      <div className="relative bg-gray-900/90 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-gray-700 w-full max-w-md animate-fadeIn text-gray-100">
        <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text mb-3">
          Welcome Back
        </h2>

        <p className="text-center text-gray-300 mb-6 text-lg">
          Continue your journey with{" "}
          <span className="font-bold text-purple-400">ARIVOX</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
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
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                onChange={handleChange}
                className="w-full mt-2 p-3 border rounded-xl bg-gray-800/70 text-gray-100 focus:ring-2 focus:ring-purple-500 outline-none shadow"
                placeholder="Enter your password"
              />
              <span
                className="absolute right-4 top-4 cursor-pointer text-gray-400 hover:text-gray-100"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <p className="text-right text-sm text-purple-400 hover:text-purple-300 cursor-pointer">
            <a href="/forgot-password">Forgot Password?</a>
          </p>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 active:scale-95 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-300 mt-6">
          Don't have an account?{" "}
          <a href="/signup" className="text-purple-400 font-semibold hover:underline">
            Sign up
          </a>
        </p>
      </div>

      {/* Animation */}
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
