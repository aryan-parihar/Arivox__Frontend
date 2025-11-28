// ================================================
// ✅ ARIVOX CourseDetails.jsx (Final Production Version)
// ================================================
// Displays course details, video, instructor info,
// enrollment button, and a conditional "View Quizzes"
// button (only visible when user is enrolled).
// ================================================

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { User, Clock, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  //  Fetch course details from backend
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        // Include token if available (to detect enrollment)
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        // Fetch course details
        const res = await axios.get(`http://localhost:5001/api/courses/${id}`, {
          headers,
        });

        // Backend should return { course: {..., isEnrolled: true/false} }
        setCourse(res.data.course || res.data);
      } catch (err) {
        console.error("Error fetching course:", err);
        toast.error("Failed to load course details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  //  Handle student enrollment
  const handleEnroll = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login as a student to enroll!");
      return;
    }

    setEnrolling(true);
    try {
      // POST enroll request
      const res = await axios.post(
        `http://localhost:5001/api/courses/${id}/enroll`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(res.data.message || "Enrolled successfully!");

      //  Update UI immediately
      setCourse((prev) => ({ ...prev, isEnrolled: true }));
    } catch (err) {
      console.error("Enrollment error:", err);
      toast.error(err.response?.data?.message || "Enrollment failed.");
    } finally {
      setEnrolling(false);
    }
  };

  //  Loading state
  if (loading)
    return (
      <div className="text-center text-gray-500 mt-10 text-lg font-medium">
        Loading course details...
      </div>
    );

  //  If course not found
  if (!course)
    return (
      <div className="text-center text-gray-500 mt-10 text-lg font-medium">
        Course not found.
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 border border-gray-200">
        {/*  Course Title */}
        <motion.h1
          className="text-3xl font-bold text-gray-900 mb-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {course.title}
        </motion.h1>

        {/*  Course Description */}
        <p className="text-gray-600 mb-6 text-lg">{course.description}</p>

        {/*  Instructor / ⏱ Duration / 📘 Level */}
        <div className="flex flex-wrap items-center text-gray-500 text-sm gap-4 mb-6">
          <span className="flex items-center gap-1">
            <User size={16} /> {course.instructor?.name || "Unknown"}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={16} /> {course.duration || "1h"}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen size={16} /> {course.level || "Beginner"}
          </span>
        </div>

        {/*  Video Section */}
        {course.video ? (
          <motion.video
            key={course.video}
            controls
            className="w-full rounded-xl shadow-md mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <source
              src={`http://localhost:5001${course.video}`}
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </motion.video>
        ) : (
          <p className="text-gray-400 italic mb-6">
            No video uploaded for this course yet.
          </p>
        )}

        {/*  Enroll Button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleEnroll}
          disabled={enrolling}
          className={`w-full py-3 rounded-xl text-white font-semibold text-lg transition-all ${
            enrolling
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90"
          }`}
        >
          {enrolling ? "Enrolling..." : "Enroll Now"}
        </motion.button>

        {/*  Conditional “View Quizzes” Button */}
        {course.isEnrolled && (
          <div className="mt-6 text-center">
            <Link
              to={`/course/${course._id}/quizzes`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-all duration-200"
            >
              View Quizzes
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
