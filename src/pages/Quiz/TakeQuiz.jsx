// ===============================================
// ✅ ARIVOX TakeQuiz.jsx (Final Updated Version)
// ===============================================
// 🔥 Features:
// - Securely fetch quiz details from backend
// - Start attempt (record quiz start & get timer info)
// - Countdown timer with auto-submit when time expires
// - Manual quiz submission by user
// - Certificate download if passed
// ===============================================

import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function TakeQuiz() {
  // Extract quiz ID from route parameters
  const { id } = useParams();
  const navigate = useNavigate();

  // -----------------------
  //  State Variables
  // -----------------------
  const [quiz, setQuiz] = useState(null);           // Store quiz details
  const [answers, setAnswers] = useState([]);       // Store selected answers for each question
  const [scoreText, setScoreText] = useState(null); // Display score after submission
  const [timeLeft, setTimeLeft] = useState(0);      // Countdown timer (in seconds)
  const timerRef = useRef(null);                    // To manage interval cleanup
  const [attemptId, setAttemptId] = useState(null); // Track server attempt ID
  const [loading, setLoading] = useState(true);     // Loading state while fetching quiz

  // ==================================================
  //  Step 1: Fetch Quiz + Start Attempt
  // ==================================================
  useEffect(() => {
    const init = async () => {
      try {
        // Get JWT token from localStorage
        const token = localStorage.getItem("token");
        if (!token) {
          alert("Please login to take the quiz.");
          navigate("/login");
          return;
        }

        // 1️ Fetch quiz details (GET /api/quizzes/:id)
        const resQuiz = await axios.get(`http://localhost:5001/api/quizzes/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        //  Safely extract quiz data (in case backend response shape varies)
        const quizData = resQuiz.data.quiz || resQuiz.data;

        // Validate that quiz data and questions exist
        if (!quizData || !quizData.questions) {
          throw new Error("Invalid quiz data received from server.");
        }

        // Store quiz in state
        setQuiz(quizData);

        // Initialize answer array with null values (for each question)
        setAnswers(new Array(quizData.questions.length).fill(null));

        // 2 Start quiz attempt (POST /api/quizzes/:id/start)
        // This call records that a user has started the quiz and returns attempt info
        const resStart = await axios.post(
          `http://localhost:5001/api/quizzes/${id}/start`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const attempt = resStart.data.attempt;
        setAttemptId(attempt.id); // Store attempt ID for later submission

        //  If quiz has time limit, set countdown timer
        if (attempt.timeLimit && attempt.timeLimit > 0) {
          setTimeLeft(attempt.timeLimit);
        }
      } catch (err) {
        // Handle errors gracefully
        console.error("Error starting quiz:", err.response?.data || err);
        alert(err.response?.data?.message || "Unable to start quiz.");
        navigate(-1); // Go back to previous page if quiz cannot start
      } finally {
        // Stop showing loading message once done
        setLoading(false);
      }
    };

    // Execute the init function when component mounts
    init();

    // Cleanup timer on unmount (important to prevent memory leaks)
    return () => clearInterval(timerRef.current);
  }, [id, navigate]);

  // ==================================================
  //  Step 2: Timer Countdown (client-side only)
  // ==================================================
  useEffect(() => {
    // If there’s no time left or no timer, skip
    if (!timeLeft || timeLeft <= 0) return;

    // Start 1-second interval
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        // When timer hits zero, auto-submit
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(true); // true = auto-submit
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    // Clear interval on component unmount
    return () => clearInterval(timerRef.current);
  }, [timeLeft]);

  // ==================================================
  //  Step 3: Handle Answer Selection
  // ==================================================
  const handleAnswer = (qIndex, optionIndex) => {
    // Copy previous answers
    const updated = [...answers];
    // Update answer for the given question index
    updated[qIndex] = optionIndex;
    // Save updated answers
    setAnswers(updated);
  };

  // ==================================================
  // Step 4: Submit Quiz (Manual or Auto)
  // ==================================================
  const handleSubmit = async (auto = false) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("You must be logged in to submit the quiz.");

      // Submit answers to backend (POST /api/quizzes/:id/submit)
      const res = await axios.post(
        `http://localhost:5001/api/quizzes/${id}/submit`,
        { answers, attemptId }, // Send selected answers + attempt reference
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Extract result data
      const result = res.data.result;
      if (!result) throw new Error("Invalid result data received from server.");

      // Format and display score (e.g., 3/5 (60%))
      setScoreText(`${result.score}/${result.totalQuestions} (${result.percentage.toFixed(1)}%)`);

      //  If the user passed, optionally allow certificate download
      if (result.passed) {
        if (window.confirm("🎉 You passed! Do you want to download your certificate?")) {
          window.open(`http://localhost:5001/api/quizzes/${id}/certificate/${result._id}`, "_blank");
        }
      }
    } catch (err) {
      console.error("Submit error:", err.response?.data || err);
      alert(err.response?.data?.message || "Error submitting quiz.");
    } finally {
      // Stop timer after submission
      clearInterval(timerRef.current);
    }
  };

  // ==================================================
  //  Step 5: Render Quiz UI
  // ==================================================
  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading quiz...</p>;

  if (!quiz)
    return <p className="text-center mt-10 text-gray-600">Quiz not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* ===========================
           Quiz Header Section
      ============================ */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">{quiz.title}</h1>
        {timeLeft > 0 && (
          <div className="text-sm font-semibold text-red-600">
            Time left: {Math.floor(timeLeft / 60)}:
            {String(timeLeft % 60).padStart(2, "0")}
          </div>
        )}
      </div>

      {/* ===========================
           Quiz Questions Section
      ============================ */}
      {quiz.questions.map((q, i) => (
        <div key={i} className="mb-4 border p-3 rounded-lg shadow-sm bg-white">
          {/* Question Text */}
          <p className="font-semibold mb-2">
            {i + 1}. {q.questionText}
          </p>

          {/* Multiple Choice Options */}
          {q.options.map((opt, j) => (
            <label key={j} className="block mb-1 cursor-pointer">
              <input
                type="radio"
                name={`q-${i}`} // group per question
                checked={answers[i] === j} // mark selected option
                onChange={() => handleAnswer(i, j)} // handle change
                className="mr-2"
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      {/* ===========================
           Control Buttons Section
      ============================ */}
      <div className="flex gap-3 mt-6">
        {/* Submit Button */}
        <button
          onClick={() => handleSubmit(false)} // false = manual submit
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
        >
          Submit Quiz
        </button>

        {/* Cancel Button */}
        <button
          onClick={() => navigate(-1)} // go back
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg shadow"
        >
          Cancel
        </button>
      </div>

      {/* ===========================
           Display Score Section
      ============================ */}
      {scoreText && (
        <p className="mt-6 text-xl font-semibold text-center text-indigo-700">
          Your Score: {scoreText}
        </p>
      )}
    </div>
  );
}
