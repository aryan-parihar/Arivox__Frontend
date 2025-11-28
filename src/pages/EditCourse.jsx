import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { BookOpen, Layers, Clock, UploadCloud, PlayCircle } from "lucide-react";

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    level: "Beginner",
    duration: "1h",
    video: null,
  });
  const [previewVideo, setPreviewVideo] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const token = localStorage.getItem("token");

  //  Fetch existing course data
  useEffect(() => {
    fetchCourseDetails();
  }, []);

  const fetchCourseDetails = async () => {
    try {
      const res = await axios.get(`http://localhost:5001/api/courses/${id}`);
      const { title, description, level, duration, video } = res.data.course;
      setFormData({ title, description, level, duration, video: null });
      setPreviewVideo(video);
    } catch (err) {
      console.error("Error fetching course details:", err);
      toast.error("Failed to load course details!");
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleVideoChange = (e) => setFormData({ ...formData, video: e.target.files[0] });

  //  Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("description", formData.description);
      form.append("level", formData.level);
      form.append("duration", formData.duration);
      if (formData.video) form.append("video", formData.video);

      const res = await axios.put(
        `http://localhost:5001/api/courses/${id}`,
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

      toast.success("✅ Course updated successfully!");
      console.log("Updated course:", res.data.course);

      setTimeout(() => navigate("/teacher"), 1500);
    } catch (error) {
      console.error("Update Error:", error);
      toast.error(error.response?.data?.message || "Failed to update course!");
    } finally {
      setIsSubmitting(false);
    }
  };

  //  Open old video in new tab
  const handlePreviewVideo = () => {
    if (!previewVideo) {
      toast.error("No video available!");
      return;
    }
    window.open(`http://localhost:5001${previewVideo}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-slate-100 py-16 px-6">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="max-w-2xl mx-auto bg-white p-10 shadow-md rounded-2xl border border-gray-200">
        <motion.h1
          className="text-3xl font-bold text-gray-800 mb-6 text-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          ✏️ Edit Course – ARIVOX
        </motion.h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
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

          {/* Description */}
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

          {/* Level & Duration */}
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

          {/* Video Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Upload New Video (optional)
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
                {formData.video ? (
                  <span className="font-medium text-indigo-600">{formData.video.name}</span>
                ) : (
                  <span>Click to upload new video file</span>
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

          {/* Preview Existing Video */}
          {previewVideo && (
            <div className="flex justify-center mt-4">
              <button
                type="button"
                onClick={handlePreviewVideo}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200 transition"
              >
                <PlayCircle size={18} /> Watch Current Video
              </button>
            </div>
          )}

          {/* Submit Button */}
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
            {isSubmitting ? "Updating..." : "Update Course"}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
