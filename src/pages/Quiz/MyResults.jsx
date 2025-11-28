
// ===============================================
//  ARIVOX MyResults.jsx (Enhanced Safe + Secure Certificate)
// ===============================================
// Displays all quiz results for the logged-in student
// Handles loading, empty results, and fetch errors gracefully.
// Keeps your previous logic flow intact.
// ===============================================

import { useEffect, useState } from "react";
import axios from "axios";
import { Trophy, Loader2, Download } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function MyResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("Please login first!");
          return;
        }

        const res = await axios.get("http://localhost:5001/api/quizzes/my-results", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data && Array.isArray(res.data.results)) {
          setResults(res.data.results);
        } else {
          setResults([]);
        }
      } catch (err) {
        console.error("❌ Error fetching quiz results:", err);
        toast.error("Failed to fetch quiz results.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  //  Secure certificate download with token
  const downloadCertificate = async (resultId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login first!");
        return;
      }

      const res = await fetch(`http://localhost:5001/api/quizzes/certificate/${resultId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const err = await res.json();
        toast.error(`❌ Failed to download: ${err.message}`);
        return;
      }

      //  Create a downloadable PDF blob
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `certificate_${resultId}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("✅ Certificate downloaded successfully!");
    } catch (error) {
      console.error("❌ Certificate download error:", error);
      toast.error("Error downloading certificate. Please try again.");
    }
  };

  //  Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-gray-500">
        <Loader2 className="animate-spin mb-3" size={32} />
        <p>Loading your quiz results...</p>
      </div>
    );
  }

  //  Empty state
  if (!results || results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-gray-500">
        <Trophy className="mb-3" size={40} />
        <p className="text-lg font-medium">No quiz results yet.</p>
        <p className="text-sm text-gray-400">
          Take some quizzes to see your progress here!
        </p>
      </div>
    );
  }

  //  Render quiz results
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Toaster position="top-center" />
      <h1 className="text-2xl font-bold mb-4">My Quiz Results</h1>

      {results.map((r) => (
        <div
          key={r._id}
          className="border p-4 rounded mb-3 shadow-sm hover:shadow-md transition bg-white"
        >
          <p className="font-semibold text-gray-800">
            {r.quiz?.title || "Untitled Quiz"}
          </p>
          <p className="text-gray-600">
            Score: {r.score}/{r.totalQuestions}
          </p>
          <p className="text-gray-600">
            Percentage: {r.percentage?.toFixed(1) || 0}%
          </p>

          {/*  Pass/Fail status */}
          <p
            className={`mt-1 font-medium ${
              r.passed ? "text-green-600" : "text-red-500"
            }`}
          >
            {r.passed ? "Passed ✅" : "Failed ❌"}
          </p>

          {/* Secure certificate download */}
          {r.passed && (
            <button
              onClick={() => downloadCertificate(r._id)}
              className="flex items-center gap-2 mt-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded hover:opacity-90 transition"
            >
              <Download size={16} />
              Download Certificate
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
