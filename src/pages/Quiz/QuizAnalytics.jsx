import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function QuizAnalytics() {
  const { id } = useParams(); // quiz id
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get(`/api/quizzes/${id}/analytics`, { headers: { Authorization: `Bearer ${token}` }});
      setAnalytics(res.data.analytics);
    };
    fetch();
  }, [id]);

  if (!analytics) return <p>Loading analytics...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Quiz Analytics</h1>

      <div className="mb-4">
        <p><strong>Average Score:</strong> {analytics.average.toFixed(1)}%</p>
        <p><strong>Participation:</strong> {analytics.participation} attempts</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Top Performers</h2>
        {analytics.top.length === 0 ? <p>No attempts yet.</p> :
          <ul>
            {analytics.top.map((t, i) => (
              <li key={i} className="border p-2 mb-2">
                <p><strong>{t.student.name}</strong> — {t.percentage.toFixed(1)}% ({t.score} pts)</p>
              </li>
            ))}
          </ul>
        }
      </div>
    </div>
  );
}
