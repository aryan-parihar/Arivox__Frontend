// ==============================================
// ARIVOX - Create / Edit Quiz Page (Final Version)
// ==============================================
// This component is used by teachers or admins to create or edit quizzes.
// - It auto-loads teacher's courses (dropdown instead of typing Course ID).
// - Supports both creating new quizzes and editing existing ones.
// - Includes question/option management and time limit, attempts, and pass % settings.
// ==============================================

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function CreateEditQuiz() {
  const { id } = useParams(); // "id" exists only in edit mode (when editing an existing quiz)
  const navigate = useNavigate();

  // =============================
  // State Variables
  // =============================
  const [title, setTitle] = useState(""); // quiz title
  const [courses, setCourses] = useState([]); // list of teacher’s courses
  const [selectedCourse, setSelectedCourse] = useState(""); // selected course _id
  const [description, setDescription] = useState(""); // quiz description
  const [timeLimit, setTimeLimit] = useState(0); // time limit in seconds
  const [attemptsAllowed, setAttemptsAllowed] = useState(0); // 0 = unlimited attempts
  const [passingScore, setPassingScore] = useState(50); // passing % threshold

  // Question list state (each question = {questionText, options[4], correctAnswerIndex})
  const [questions, setQuestions] = useState([
    { questionText: "", options: ["", "", "", ""], correctAnswer: 0 },
  ]);

  // =============================
  //  useEffect: Fetch quiz (if editing) + Fetch teacher courses
  // =============================
  useEffect(() => {
    const token = localStorage.getItem("token");

    //  1. Fetch quiz details if editing
    if (id) {
      const fetchQuiz = async () => {
        try {
          const res = await axios.get(
            `http://localhost:5001/api/quizzes/${id}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          const q = res.data.quiz;

          // Populate form fields with quiz data
          setTitle(q.title);
          setSelectedCourse(q.course); // set the associated course
          setDescription(q.description || "");
          setTimeLimit(q.timeLimit || 0);
          setAttemptsAllowed(q.attemptsAllowed || 0);
          setPassingScore(q.passingScore || 50);
          setQuestions(q.questions);
        } catch (err) {
          console.error("Error fetching quiz details:", err);
        }
      };
      fetchQuiz();
    }

    //  2. Fetch all courses created by this teacher (for dropdown)
    const fetchCourses = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5001/api/courses/teacher/my-courses",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCourses(res.data.courses || []);
      } catch (err) {
        console.error("Error loading teacher courses:", err);
      }
    };
    fetchCourses();
  }, [id]);

  // =============================
  // ➕ Add a New Question
  // =============================
  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", options: ["", "", "", ""], correctAnswer: 0 },
    ]);
  };

  // =============================
  //  Save or Update Quiz
  // =============================
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      // Validate input before sending
      if (!selectedCourse) {
        alert("Please select a course before saving the quiz.");
        return;
      }

      const payload = {
        title,
        course: selectedCourse, //  sends valid ObjectId now
        description,
        timeLimit,
        attemptsAllowed,
        passingScore,
        questions,
      };

      // If "id" exists → UPDATE mode, else CREATE mode
      if (id) {
        await axios.put(
          `http://localhost:5001/api/quizzes/${id}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("✅ Quiz updated successfully!");
      } else {
        await axios.post(
          "http://localhost:5001/api/quizzes",
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("✅ Quiz created successfully!");
      }

      // Redirect back to the quiz list of the selected course
      navigate(`/course/${selectedCourse}/quizzes`);
    } catch (err) {
      console.error("Error saving quiz:", err.response?.data || err.message);
      alert(err.response?.data?.message || " Failed to save quiz!");
    }
  };

  // =============================
  //  Render Form UI
  // =============================
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Edit Quiz" : "Create Quiz"}
      </h1>

      {/* Quiz Title */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Quiz Title"
        className="w-full mb-2 p-2 border rounded"
      />

      {/* Course Dropdown (Auto-loaded from backend) */}
      <select
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">Select Course</option>
        {courses.map((c) => (
          <option key={c._id} value={c._id}>
            {c.title}
          </option>
        ))}
      </select>

      {/* Quiz Description */}
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Quiz Description"
        className="w-full mb-2 p-2 border rounded"
      />

      {/* Quiz Settings */}
      <div className="grid grid-cols-3 gap-2 mb-2">
        <input
          type="number"
          value={timeLimit}
          onChange={(e) => setTimeLimit(Number(e.target.value))}
          placeholder="Time limit (sec)"
          className="p-2 border rounded"
        />
        <input
          type="number"
          value={attemptsAllowed}
          onChange={(e) => setAttemptsAllowed(Number(e.target.value))}
          placeholder="Attempts allowed (0 = unlimited)"
          className="p-2 border rounded"
        />
        <input
          type="number"
          value={passingScore}
          onChange={(e) => setPassingScore(Number(e.target.value))}
          placeholder="Passing % (e.g., 50)"
          className="p-2 border rounded"
        />
      </div>

      {/* Question Section */}
      {questions.map((q, i) => (
        <div key={i} className="border p-3 rounded mb-3 bg-gray-50">
          {/* Question Text */}
          <input
            value={q.questionText}
            onChange={(e) => {
              const updated = [...questions];
              updated[i].questionText = e.target.value;
              setQuestions(updated);
            }}
            placeholder={`Question ${i + 1}`}
            className="w-full mb-2 p-2 border rounded"
          />

          {/* Question Options */}
          {q.options.map((opt, j) => (
            <input
              key={j}
              value={opt}
              onChange={(e) => {
                const updated = [...questions];
                updated[i].options[j] = e.target.value;
                setQuestions(updated);
              }}
              placeholder={`Option ${j + 1}`}
              className="w-full mb-1 p-2 border rounded"
            />
          ))}

          {/* Correct Answer Selector */}
          <select
            value={q.correctAnswer}
            onChange={(e) => {
              const updated = [...questions];
              updated[i].correctAnswer = Number(e.target.value);
              setQuestions(updated);
            }}
            className="p-2 border rounded w-full"
          >
            <option value={0}>Option 1</option>
            <option value={1}>Option 2</option>
            <option value={2}>Option 3</option>
            <option value={3}>Option 4</option>
          </select>
        </div>
      ))}

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={handleAddQuestion}
          className="px-4 py-2 bg-gray-600 text-white rounded"
        >
          + Add Question
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          {id ? "Update Quiz" : "Save Quiz"}
        </button>
      </div>
    </div>
  );
}
