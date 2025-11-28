import { useState, useEffect } from "react";
import axios from "axios";

export default function CreateQuiz() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { questionText: "", options: ["", "", "", ""], correctAnswer: 0 },
  ]);

  //  Load teacher’s courses for dropdown
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token");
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
  }, []);

  //  Save quiz
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!selectedCourse) {
        alert("Please select a course before saving!");
        return;
      }

      const payload = { title, course: selectedCourse, questions };

      const res = await axios.post("http://localhost:5001/api/quizzes", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(" Quiz created successfully!");
      console.log("Quiz created:", res.data);
    } catch (err) {
      console.error("Quiz creation failed:", err.response?.data || err);
      alert(err.response?.data?.message || "Error creating quiz.");
    }
  };

  //  Add new question
  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", options: ["", "", "", ""], correctAnswer: 0 },
    ]);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create Quiz</h1>

      {/* Select Course */}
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

      {/* Quiz Title */}
      <input
        type="text"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      {/* Question Inputs */}
      {questions.map((q, i) => (
        <div key={i} className="border p-4 mb-3 rounded-lg">
          {/* Question Text */}
          <input
            type="text"
            placeholder={`Question ${i + 1}`}
            value={q.questionText}
            onChange={(e) => {
              const updated = [...questions];
              updated[i].questionText = e.target.value;
              setQuestions(updated);
            }}
            className="w-full mb-2 p-2 border rounded"
          />

          {/* Options */}
          {q.options.map((opt, j) => (
            <input
              key={j}
              type="text"
              placeholder={`Option ${j + 1}`}
              value={opt}
              onChange={(e) => {
                const updated = [...questions];
                updated[i].options[j] = e.target.value;
                setQuestions(updated);
              }}
              className="w-full mb-1 p-2 border rounded"
            />
          ))}

          {/* Correct Answer Dropdown */}
          <select
            value={q.correctAnswer}
            onChange={(e) => {
              const updated = [...questions];
              updated[i].correctAnswer = Number(e.target.value);
              setQuestions(updated);
            }}
            className="p-2 border rounded"
          >
            <option value={0}>Option 1</option>
            <option value={1}>Option 2</option>
            <option value={2}>Option 3</option>
            <option value={3}>Option 4</option>
          </select>
        </div>
      ))}

      {/* Buttons */}
      <button
        onClick={handleAddQuestion}
        className="bg-gray-600 text-white px-4 py-2 rounded"
      >
        + Add Question
      </button>
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-6 py-2 ml-3 rounded"
      >
        Save Quiz
      </button>
    </div>
  );
}
