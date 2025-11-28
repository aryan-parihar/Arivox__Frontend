

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { User, Clock } from "lucide-react";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/courses");
        setCourses(res.data.courses || []);
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg font-medium">
        Loading courses...
      </div>
    );

  if (!courses.length)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg font-medium">
        No courses available.
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 py-16 px-6">

      <h1 className="text-center text-4xl font-extrabold text-gray-900 tracking-tight">
        🎓 Explore ARIVOX Courses
      </h1>

      <p className="text-center text-gray-700 mt-2 mb-12 max-w-2xl mx-auto">
        Master new skills with beautifully crafted learning experiences.
      </p>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {courses.map((course, index) => (
          <motion.div
            key={course._id}
            className="bg-gray-900/90 text-gray-100 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden border border-gray-700 hover:shadow-purple-500/20 hover:-translate-y-1 transition-all"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Gradient Header */}
            <div
              className={`h-36 bg-gradient-to-br ${
                index % 3 === 0
                  ? "from-purple-600 to-indigo-500"
                  : index % 3 === 1
                  ? "from-blue-600 to-cyan-500"
                  : "from-pink-500 to-purple-400"
              }`}
            ></div>

            {/* Card Content */}
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">{course.title}</h2>

              <p className="text-gray-300 text-sm line-clamp-3 mb-4">
                {course.description}
              </p>

              <div className="flex items-center text-gray-400 text-sm gap-4 mb-6">
                <span className="flex items-center gap-1">
                  <User size={15} /> {course.instructor?.name || "Unknown"}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={15} /> {course.duration || "1h"}
                </span>
              </div>

              <Link
                to={`/courses/${course._id}`}
                className="block text-center px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:opacity-90 transition"
              >
                View Details
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
