import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import ForgotPassword from "./pages/ForgotPassword.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Profile from "./pages/Profile.jsx";
import AddCourse from "./pages/AddCourse.jsx";
import CourseDetails from "./pages/CourseDetails.jsx"; 
import MyCourses from "./pages/MyCourses.jsx";
import TeacherDashboard from "./pages/TeacherDashboard";
import EditCourse from "./pages/EditCourse";
import CreateQuiz from "./pages/Quiz/CreateQuiz";
import TakeQuiz from "./pages/Quiz/TakeQuiz";
import QuizList from "./pages/Quiz/QuizList";
import MyResults from "./pages/Quiz/MyResults";
import QuizResults from "./pages/Quiz/QuizResults";
import CreateEditQuiz from "./pages/Quiz/CreateEditQuiz";
import QuizAnalytics from "./pages/Quiz/QuizAnalytics";

export default function App() {
  return (
    <BrowserRouter>
      {/*  ARIVOX Global Navbar */}
      <Navbar />

      {/*  Page Layout Wrapper */}
      <div className="pt-20 px-6 bg-gray-50 min-h-screen">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected/Admin Routes */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-course" element={<AddCourse />} />

          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/edit-course/:id" element={<EditCourse />} />

          <Route path="/create-quiz" element={<CreateQuiz />} />
          <Route path="/quiz/:id" element={<TakeQuiz />} />

          <Route path="/course/:id/quizzes" element={<QuizList />} />

          <Route path="/quiz/:id/results" element={<QuizResults />} />
          <Route path="/my-results" element={<MyResults />} />
          <Route path="/create-quiz" element={<CreateEditQuiz />} />
          <Route path="/edit-quiz/:id" element={<CreateEditQuiz />} />
          <Route path="/quiz/:id/analytics" element={<QuizAnalytics />} />
        </Routes>
      </div>

      {/*   FOOTER (Always visible at bottom) */}
      <Footer />
    </BrowserRouter>
  );
}
