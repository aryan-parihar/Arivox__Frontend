

  // frontend/src/components/Footer.jsx
import { Link } from "react-router-dom";
import { Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 to-purple-600 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Branding */}
        <div>
          <h3 className="text-2xl font-bold tracking-tight">ARIVOX</h3>
          <p className="mt-2 text-sm text-indigo-100">
            Learn. Build. Ship. Courses, quizzes and progress tracking.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-semibold mb-3">Quick links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:underline">Home</Link>
            </li>
            <li>
              <Link to="/courses" className="hover:underline">Courses</Link>
            </li>
            <li>
              <Link to="/my-courses" className="hover:underline">My Courses</Link>
            </li>
            <li>
              <Link to="/my-results" className="hover:underline">My Results</Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/profile" className="hover:underline">Profile</Link></li>
            <li><Link to="/teacher" className="hover:underline">Instructor</Link></li>
            <li><a href="/docs" className="hover:underline">Docs (coming)</a></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h4 className="font-semibold mb-3">Connect</h4>
          <p className="mb-3 text-sm">Follow us for updates, tips and new courses.</p>
          <div className="flex gap-3">
            <a aria-label="Twitter" href="#" className="hover:opacity-90">
              <Twitter size={20} />
            </a>
            <a aria-label="Github" href="#" className="hover:opacity-90">
              <Github size={20} />
            </a>
            <a aria-label="LinkedIn" href="#" className="hover:opacity-90">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/20 mt-4">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-indigo-100">
          <span>© {new Date().getFullYear()} ARIVOX — All rights reserved.</span>
          <div className="mt-3 sm:mt-0 flex gap-4">
            <Link to="/terms" className="hover:underline">Terms</Link>
            <Link to="/privacy" className="hover:underline">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
