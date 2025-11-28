import { useEffect, useState } from "react";
import axios from "axios";
import { Shield, Trash2, UserPlus, BookOpen, Users, GraduationCap, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  const [analytics, setAnalytics] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    totalEnrollments: 0,
  });

  //  Fetch users and courses together
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, coursesRes] = await Promise.all([
          axios.get("http://localhost:5001/api/users", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5001/api/courses/admin/all-courses", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const usersData = usersRes.data.users || [];
        const coursesData = coursesRes.data.courses || [];

        setUsers(usersData);
        setCourses(coursesData);

        //  Compute analytics
        const totalStudents = usersData.filter((u) => u.role === "student").length;
        const totalTeachers = usersData.filter((u) => u.role === "teacher").length;
        const totalCourses = coursesData.length;
        const totalEnrollments = coursesData.reduce(
          (sum, c) => sum + (c.enrolledCount || 0),
          0
        );

        setAnalytics({
          totalStudents,
          totalTeachers,
          totalCourses,
          totalEnrollments,
        });
      } catch (err) {
        console.error("Dashboard Fetch Error:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  //  Promote user to teacher
  const handlePromote = async (id) => {
    try {
      await axios.put(
        `http://localhost:5001/api/users/promote/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("User promoted to teacher ✅");
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, role: "teacher" } : u))
      );
    } catch (error) {
      console.error("Promotion Error:", error);
      toast.error("Failed to promote user ❌");
    }
  };

  //  Delete user
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5001/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User deleted ✅");
      setUsers(users.filter((u) => u._id !== id));
    } catch (error) {
      console.error("Delete User Error:", error);
      toast.error("Failed to delete user ❌");
    }
  };

  //  Delete course
  const handleDeleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await axios.delete(`http://localhost:5001/api/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Course deleted ✅");
      setCourses(courses.filter((c) => c._id !== id));
    } catch (error) {
      console.error("Delete Course Error:", error);
      toast.error("Failed to delete course ❌");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl text-blue-600">
        Loading dashboard...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500 text-xl">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Toaster position="top-center" />
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Admin Dashboard 🧠
      </h1>

      {/*  Analytics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          {
            title: "Total Students",
            value: analytics.totalStudents,
            icon: <GraduationCap className="text-blue-600" size={28} />,
          },
          {
            title: "Total Teachers",
            value: analytics.totalTeachers,
            icon: <Shield className="text-indigo-600" size={28} />,
          },
          {
            title: "Total Courses",
            value: analytics.totalCourses,
            icon: <BookOpen className="text-purple-600" size={28} />,
          },
          {
            title: "Total Enrollments",
            value: analytics.totalEnrollments,
            icon: <BarChart3 className="text-green-600" size={28} />,
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 shadow-md rounded-xl border flex items-center gap-4"
          >
            <div>{card.icon}</div>
            <div>
              <h3 className="text-gray-600 text-sm">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/*  USERS MANAGEMENT */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          👥 Manage Users
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-md rounded-xl overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3 capitalize">{user.role}</td>
                    <td className="p-3 flex justify-center gap-4">
                      {user.role === "student" && (
                        <button
                          onClick={() => handlePromote(user._id)}
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold"
                        >
                          <UserPlus size={16} /> Promote
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 font-semibold"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="p-5 text-center text-gray-500 font-medium"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/*  COURSE MANAGEMENT */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          📚 Manage Courses
        </h2>

        {courses.length === 0 ? (
          <p className="text-gray-500 text-center">No courses available.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <motion.div
                key={course._id}
                className="bg-white shadow-md rounded-xl border p-6 hover:shadow-lg transition relative"
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {course.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="text-sm text-gray-500 mb-4">
                  <p>
                    👨‍🏫 <b>Instructor:</b>{" "}
                    {course.instructor?.name || "Unknown"}
                  </p>
                  <p>📧 {course.instructor?.email || "N/A"}</p>
                  <p className="flex items-center gap-2 mt-1">
                    <Users size={14} /> Enrolled: {course.enrolledCount}
                  </p>
                </div>

                <div className="flex justify-between items-center">
                  <button
                    onClick={() => handleDeleteCourse(course._id)}
                    className="flex items-center gap-2 text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                  <span className="text-xs text-gray-400">
                    {new Date(course.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
