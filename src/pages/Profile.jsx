import { useEffect, useState } from "react";
import axios from "axios";
import { User, Mail, Shield, Lock, Save, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
        setFormData({
          name: res.data.user.name,
          email: res.data.user.email,
          password: "",
        });
      } catch (error) {
        console.error("Error loading profile:", error);
        alert("Session expired. Please login again.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, token]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save Profile Changes
  const handleSave = async () => {
    try {
      const res = await axios.put(
        "http://localhost:5001/api/users/update-profile",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Profile updated successfully ✅");
      setUser(res.data.user);
      setEditing(false);
      setPasswordMode(false);
    } catch (err) {
      console.error(err);
      alert("Failed to update profile ❌");
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl text-blue-600">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex justify-center items-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex justify-center items-center text-blue-600">
            <User size={50} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-2">
          {user.name}
        </h1>
        <p className="text-center text-gray-600 mb-4 capitalize">{user.role}</p>

        <div className="space-y-4 text-gray-700">
          {/* Name */}
          <div>
            <label className="font-medium flex items-center gap-2 mb-1">
              <User size={18} /> Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              disabled={!editing}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2 ${
                editing ? "border-blue-400 focus:ring-2 focus:ring-blue-300" : "bg-gray-100"
              }`}
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-medium flex items-center gap-2 mb-1">
              <Mail size={18} /> Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled={!editing}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2 ${
                editing ? "border-blue-400 focus:ring-2 focus:ring-blue-300" : "bg-gray-100"
              }`}
            />
          </div>

          {/* Password (optional update) */}
          {passwordMode && (
            <div>
              <label className="font-medium flex items-center gap-2 mb-1">
                <Lock size={18} /> New Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter new password"
                onChange={handleChange}
                className="w-full border rounded-lg p-2 border-blue-400 focus:ring-2 focus:ring-blue-300"
              />
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Edit Profile
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition font-semibold flex items-center gap-2"
            >
              <Save size={18} /> Save
            </button>
          )}

          <button
            onClick={() => setPasswordMode(!passwordMode)}
            className="text-blue-600 hover:underline font-medium"
          >
            {passwordMode ? "Cancel Password Change" : "Change Password"}
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={handleLogout}
            className="text-red-500 flex justify-center items-center gap-2 mx-auto hover:text-red-600"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
