

// =========================================
// 📘 ARIVOX - QuizList.jsx (Safe Version)
// =========================================
// Lists all quizzes for a specific course.
// Handles loading, empty state, and prevents
// crashes when API data is still loading.
// =========================================

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function QuizList() {
  const { id } = useParams(); // course ID from URL
  const [quizzes, setQuizzes] = useState([]); // ✅ initialize as empty array
  const [loading, setLoading] = useState(true);

  //  Fetch quizzes for this course
  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5001/api/courses/${id}/quizzes`
        );
        // Defensive check if API sends null or missing array
        setQuizzes(res.data.quizzes || []);
      } catch (err) {
        console.error("Error fetching quizzes:", err);
        setQuizzes([]); // fallback to empty list
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, [id]);

  //  Loading state
  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-500">
        Loading quizzes...
      </div>
    );
  }

  //  No quizzes case
  if (!quizzes || quizzes.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-600">
        No quizzes found for this course.
      </div>
    );
  }

  //  Main render
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-2xl font-bold text-center mb-6">
        Quizzes for this Course
      </h1>

      <div className="max-w-4xl mx-auto grid gap-4">
        {quizzes.map((quiz) => (
          <div
            key={quiz._id}
            className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition-all"
          >
            <h2 className="text-xl font-semibold text-gray-800">
              {quiz.title}
            </h2>
            <p className="text-gray-500 text-sm mb-3">
              {quiz.description || "No description"}
            </p>
            <div className="flex justify-between items-center">
              <Link
                to={`/quiz/${quiz._id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Take Quiz
              </Link>

              {/* If teacher/admin logged in */}
              <Link
                to={`/edit-quiz/${quiz._id}`}
                className="text-indigo-500 hover:underline text-sm"
              >
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

