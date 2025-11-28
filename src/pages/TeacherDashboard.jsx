

// =====================================================
// ✅ ARIVOX InstructorDashboard.jsx (Final Version)
// =====================================================
// Displays instructor’s created courses, lets them
// add/edit/delete courses, and provides a "+ Create Quiz"
// button to quickly jump to the quiz creation page.
// =====================================================

import { useEffect, useState } from "react";
import axios from "axios";
import {
  PlusCircle,
  Edit3,
  Trash2,
  BookOpen,
  Clock,
  Layers,
  PlayCircle,
  ClipboardList,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchInstructorCourses();
  }, []);

  //  Fetch courses created by the logged-in instructor
  const fetchInstructorCourses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5001/api/courses/teacher/my-courses",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error("Error fetching instructor courses:", err);
    }
  };

  //  Delete a course
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this course?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5001/api/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchInstructorCourses();
    } catch (err) {
      console.error("Error deleting course:", err);
    }
  };

  //  Open course video in new tab
  const handleViewVideo = (videoPath) => {
    if (!videoPath) {
      alert("No video available for this course!");
      return;
    }
    window.open(`http://localhost:5001${videoPath}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* =======================================
            HEADER SECTION
        ======================================= */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-10">
          <h1 className="text-3xl font-bold text-indigo-700 tracking-tight flex items-center gap-2">
            👨‍🏫 Instructor Dashboard
          </h1>

          <div className="flex gap-3">
            {/*  Add New Course */}
            <button
              onClick={() => navigate("/add-course")}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2.5 rounded-xl shadow-md hover:opacity-90 transition-all duration-300"
            >
              <PlusCircle size={20} /> Add New Course
            </button>

            {/*  Create Quiz Button */}
            <Link
              to="/create-quiz"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl shadow-md transition-all duration-300"
            >
              <ClipboardList size={20} /> Create Quiz
            </Link>
          </div>
        </div>

        {/* =======================================
            COURSES SECTION
        ======================================= */}
        {courses.length === 0 ? (
          <div className="text-center text-gray-600 text-lg mt-20">
            No courses found. Start by adding your first course!
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white/80 backdrop-blur-md rounded-2xl shadow-md hover:shadow-2xl border border-gray-100 p-6 flex flex-col justify-between transition-transform transform hover:-translate-y-1"
              >
                <div>
                  {/*  Title */}
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-2">
                    <BookOpen size={20} className="text-indigo-500" />{" "}
                    {course.title}
                  </h2>

                  {/*  Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {course.description || "No description provided."}
                  </p>

                  {/*  Metadata */}
                  <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded-lg">
                      <Layers size={14} /> {course.level || "Beginner"}
                    </span>
                    <span className="flex items-center gap-1 bg-purple-50 px-2 py-1 rounded-lg">
                      <Clock size={14} /> {course.duration || "1h"}
                    </span>
                  </div>

                  {/* 🎥 Video Preview */}
                  {course.video ? (
                    <button
                      onClick={() => handleViewVideo(course.video)}
                      className="w-full flex items-center justify-center gap-2 bg-indigo-100 text-indigo-600 py-2 rounded-lg hover:bg-indigo-200 font-medium transition"
                    >
                      <PlayCircle size={18} /> Watch Video
                    </button>
                  ) : (
                    <div className="w-full text-center py-2 text-gray-400 border border-dashed rounded-lg">
                      No video uploaded
                    </div>
                  )}
                </div>

                {/* =======================================
                    FOOTER ACTIONS
                ======================================= */}
                <div className="flex justify-between mt-6 border-t pt-4">
                  {/* ✏️ Edit Button */}
                  <button
                    onClick={() => navigate(`/edit-course/${course._id}`)}
                    className="flex items-center gap-1 px-3 py-1 bg-yellow-400 text-gray-800 rounded-md hover:bg-yellow-500 transition"
                  >
                    <Edit3 size={16} /> Edit
                  </button>

                  {/*  Delete Button */}
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>

                {/*  Created Date */}
                <p className="text-xs text-gray-400 mt-3 text-right">
                  Created on {new Date(course.createdAt).toLocaleDateString()}
                </p>

                {/*  Manage Quizzes */}
                <div className="mt-4 text-center">
                  <Link
                    to={`/course/${course._id}/quizzes`}
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                  >
                    Manage Quizzes
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

