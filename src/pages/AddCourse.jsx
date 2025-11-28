import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ added
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { UploadCloud, Video, BookOpen, Clock, Layers } from "lucide-react";

export default function AddCourse() {
  const navigate = useNavigate(); // ✅ added
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    level: "Beginner",
    duration: "1h",
  });
  const [video, setVideo] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleVideoChange = (e) => setVideo(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login as a teacher or admin!");
      return;
    }

    if (!video) {
      toast.error("Please upload a course video!");
      return;
    }

    try {
      setIsSubmitting(true);
      setUploadProgress(0);

      const form = new FormData();
      form.append("title", formData.title);
      form.append("description", formData.description);
      form.append("level", formData.level);
      form.append("duration", formData.duration);
      form.append("video", video);
      form.append("instructor", JSON.parse(localStorage.getItem("user"))._id);

      const res = await axios.post(
        "http://localhost:5001/api/courses/create",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percent);
          },
        }
      );

      toast.success("🎉 Course uploaded successfully!");
      console.log("Course Created:", res.data.course);

      setFormData({
        title: "",
        description: "",
        level: "Beginner",
        duration: "1h",
      });
      setVideo(null);
      setUploadProgress(0);

      navigate("/teacher"); // ✅ added: redirect after success
    } catch (error) {
      console.error("Upload Error:", error);
      toast.error(error.response?.data?.message || "Failed to upload course!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="max-w-2xl mx-auto bg-white p-10 shadow-md rounded-2xl border border-gray-200">
        <motion.h1
          className="text-3xl font-bold text-gray-800 mb-6 text-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🎥 Add New Course – ARIVOX
        </motion.h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Course Title
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <BookOpen size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full outline-none text-gray-700"
                placeholder="Enter course title"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full border rounded-lg px-3 py-2 outline-none text-gray-700"
              placeholder="Write a brief description"
              required
            ></textarea>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">
                Level
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <Layers size={18} className="text-gray-400 mr-2" />
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="w-full outline-none text-gray-700 bg-transparent"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">
                Duration
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <Clock size={18} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full outline-none text-gray-700"
                  placeholder="e.g. 2h 30m"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Upload Video
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition">
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="hidden"
                id="video-upload"
              />
              <label
                htmlFor="video-upload"
                className="cursor-pointer flex flex-col items-center justify-center text-gray-600"
              >
                <UploadCloud size={36} className="mb-2 text-indigo-500" />
                {video ? (
                  <span className="font-medium text-indigo-600">
                    {video.name}
                  </span>
                ) : (
                  <span>Click to upload video file</span>
                )}
              </label>
            </div>
            {uploadProgress > 0 && (
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-indigo-500 h-2 transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={isSubmitting}
            type="submit"
            className={`w-full py-3 rounded-xl text-white font-semibold text-lg transition-all ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90"
            }`}
          >
            {isSubmitting ? "Uploading..." : "Add Course"}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
