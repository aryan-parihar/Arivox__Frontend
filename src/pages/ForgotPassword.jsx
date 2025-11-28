import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/auth/forgot-password", { email });
      setMessage(res.data.message);
    } catch (error) {
      setMessage("Email not registered");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700">
        <h2 className="text-3xl font-bold text-center text-blue-500 mb-6">
          Reset Password
        </h2>

        {message && <p className="text-blue-400 text-center mb-4">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-300">Email Address</label>
            <input
              type="email"
              required
              className="w-full mt-1 p-3 rounded-md bg-gray-800 text-white border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
}
