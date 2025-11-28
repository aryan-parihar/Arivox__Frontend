import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function QuizResults() {
  const { id } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get(`/api/quizzes/${id}/results`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResults(res.data.results);
    };
    fetchResults();
  }, [id]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Quiz Results</h1>
      {results.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Student</th>
              <th className="border p-2">Score</th>
              <th className="border p-2">Percentage</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r._id}>
                <td className="border p-2">{r.student.name}</td>
                <td className="border p-2">{r.score}/{r.totalQuestions}</td>
                <td className="border p-2">{r.percentage.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
