
// ===============================================
// ARIVOX MyCourses.jsx (Final Unified + Double Click Navigation)
// ===============================================
// Dynamically adapts to user role:
// - Teachers/Admins: show created courses
// - Students: show enrolled courses & available quizzes
// - Students can double-click a course to open its video/lesson page
// ===============================================

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { PlayCircle, Clock, BookOpen, Trophy } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

// ===============================================
//  MAIN COMPONENT — MyCourses
// ===============================================
export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate(); // ✅ Navigation hook

  useEffect(() => {
    const fetchCourses = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in first!");
        return;
      }

      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const role = user?.role || "student";
        setUserRole(role);

        const url =
          role === "teacher" || role === "admin"
            ? "http://localhost:5001/api/courses/teacher/my-courses"
            : "http://localhost:5001/api/courses/my-courses";

        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setCourses(res.data.courses || []);
      } catch (error) {
        console.error("Fetch My Courses Error:", error);
        toast.error("Failed to load courses!");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  //  Loading UI
  if (loading)
    return (
      <div className="text-center text-gray-500 mt-10 text-lg font-medium">
        Loading your courses...
      </div>
    );

  //  Empty UI
  if (courses.length === 0)
    return (
      <div className="text-center text-gray-500 mt-10 text-lg font-medium">
        {userRole === "teacher" || userRole === "admin"
          ? "You haven’t created any courses yet."
          : "You haven’t enrolled in any courses yet."}
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto py-10">
      <Toaster position="top-center" />
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          {userRole === "teacher" || userRole === "admin"
            ? "📚 My Created Courses"
            : "🎓 My Enrolled Courses"}
        </h1>

        {/* Add Course for Teachers/Admins */}
        {(userRole === "teacher" || userRole === "admin") && (
          <Link
            to="/add-course"
            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition"
          >
            + Add New Course
          </Link>
        )}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <motion.div
            key={course._id}
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-5 hover:shadow-xl transition cursor-pointer"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onDoubleClick={() =>
              userRole === "student"
                ? navigate(`/courses/${course._id}`)
                : navigate(`/instructor/course/${course._id}`)
            } //  Double-click navigation added
          >
            {/*  Course Thumbnail */}
            <div className="relative w-full h-48 bg-gray-100 rounded-xl overflow-hidden mb-4">
              {course.video ? (
                <video
                  src={`http://localhost:5001${course.video}`}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <PlayCircle size={48} />
                </div>
              )}
            </div>

            {/*  Course Info */}
            <h2 className="text-xl font-semibold text-gray-800 mb-1">
              {course.title}
            </h2>
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
              {course.description}
            </p>

            <div className="flex items-center text-gray-500 text-sm gap-3 mb-4">
              <BookOpen size={16} /> {course.level || "Beginner"}
              <Clock size={16} /> {course.duration || "1h"}
            </div>

            {/*  Instructor info for students */}
            {userRole === "student" && course.instructor && (
              <p className="text-sm text-gray-500 mb-3">
                Instructor:{" "}
                <span className="font-medium text-gray-700">
                  {course.instructor?.name}
                </span>
              </p>
            )}

            {/*  Progress (Students Only) */}
            {userRole === "student" && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-1">
                  Course Progress: {course.completionPercent || 0}%
                </p>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-3 bg-blue-600 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${course.completionPercent || 0}%` }}
                  ></div>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Trophy size={15} className="text-yellow-500" />
                    Quizzes Attempted:{" "}
                    <strong>{course.quizzesAttempted || 0}</strong>
                  </span>
                </div>
              </div>
            )}

            {/*  Quizzes Section */}
            {userRole === "student" && (
              <StudentQuizSection courseId={course._id} />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ===============================================
//  StudentQuizSection Component
// ===============================================
function StudentQuizSection({ courseId }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:5001/api/quizzes/course/${courseId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setQuizzes(res.data.quizzes || []);
      } catch (err) {
        console.error("Error loading quizzes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, [courseId]);

  if (loading)
    return <p className="text-gray-500 text-sm">Loading quizzes...</p>;

  if (quizzes.length === 0)
    return (
      <p className="text-gray-400 text-sm italic">
        No quizzes yet for this course.
      </p>
    );

  return (
    <div className="mt-3">
      <h3 className="font-semibold mb-2 text-gray-800">Available Quizzes:</h3>
      <ul className="space-y-2">
        {quizzes.map((quiz) => (
          <li
            key={quiz._id}
            className="flex justify-between items-center border p-2 rounded hover:bg-gray-50"
          >
            <div>
              <p className="font-medium">{quiz.title}</p>
              {quiz.timeLimit > 0 && (
                <p className="text-xs text-gray-500">
                  ⏱️ Time Limit: {Math.floor(quiz.timeLimit / 60)} min
                </p>
              )}
            </div>
            <Link
              to={`/quiz/${quiz._id}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
            >
              Take Quiz
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

