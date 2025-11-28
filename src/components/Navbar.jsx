

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { ChevronDown, LogOut, User } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [userRole, setUserRole] = useState("");

  //  Check login state & user role whenever route changes
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      setIsLoggedIn(true);
      const parsed = JSON.parse(storedUser);
      setUserRole(parsed.role || "");
    } else {
      setIsLoggedIn(false);
      setUserRole("");
    }
  }, [location]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserRole("");
    alert("Logged out successfully ✅");
    navigate("/login");
  };

  //  Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-[#4C1D95] via-[#6D28D9] to-[#7C3AED] shadow-lg py-4 px-6 flex justify-between items-center fixed w-full top-0 z-50 backdrop-blur-md bg-opacity-95">
      {/* Logo */}
      <div
        className="text-3xl font-extrabold text-white tracking-wide cursor-pointer hover:scale-105 transition-transform"
        onClick={() => navigate("/")}
      >
        <span className="text-white">ARI</span>
        <span className="text-yellow-300">VOX</span>
      </div>

      {/* Nav Links */}
      <div className="flex gap-6 text-white font-medium items-center">
        <Link
          to="/"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Home
        </Link>

        <Link
          to="/courses"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Courses
        </Link>

        {/* When user not logged in */}
        {!isLoggedIn ? (
          <>
            <Link
              to="/login"
              className="hover:text-yellow-300 transition font-semibold"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="border border-yellow-300 text-yellow-300 px-4 py-2 rounded-full hover:bg-yellow-300 hover:text-[#4C1D95] transition font-semibold"
            >
              Signup
            </Link>
          </>
        ) : (
          // When user is logged in
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-yellow-300 text-[#4C1D95] px-4 py-2 rounded-full font-semibold hover:opacity-90 transition-all shadow-md"
            >
              <User size={18} />
              {userRole === "admin"
                ? "Admin"
                : userRole === "teacher"
                ? "Teacher"
                : "Student"}
              <ChevronDown size={16} />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 animate-fadeIn backdrop-blur-md">
                {userRole === "admin" && (
                  <Link
                    to="/admin-dashboard"
                    className="block px-5 py-3 hover:bg-gray-100 text-gray-700 flex items-center gap-2 rounded-t-xl"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    <User size={16} /> Dashboard
                  </Link>
                )}

                {(userRole === "teacher" || userRole === "admin") && (
                  <Link
                    to="/teacher"
                    className="block px-5 py-3 hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    🎓 My Courses
                  </Link>
                )}

                {userRole === "student" && (
                  <>
                    <Link
                      to="/my-courses"
                      className="block px-5 py-3 hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      🎓 My Courses
                    </Link>
                    <Link
                      to="/my-results"
                      className="block px-5 py-3 hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      📊 My Results
                    </Link>
                  </>
                )}

                <Link
                  to="/profile"
                  className="block px-5 py-3 hover:bg-gray-100 text-gray-700 flex items-center gap-2"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <User size={16} /> My Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-5 py-3 hover:bg-red-50 text-red-600 flex items-center gap-2 rounded-b-xl transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
