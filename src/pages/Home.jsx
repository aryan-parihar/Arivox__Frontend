

  export default function Home() {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-100 via-white to-purple-100 flex flex-col items-center px-6 py-20">
  
        {/* Dark Mode Text Box ONLY */}
        <div className="max-w-4xl p-10 bg-gray-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-700 animate-fadeIn">
          <h1 className="text-6xl font-extrabold text-purple-300 drop-shadow-sm">
            Welcome to ARIVOX
          </h1>
  
          <p className="text-2xl text-gray-300 mt-3 font-medium tracking-wide">
            Your voice, your vision, your victory
          </p>
  
          <div className="max-w-3xl mx-auto mt-8 text-gray-300 text-lg leading-relaxed space-y-5">
            <p>
              <span className="font-semibold text-purple-400">Arivox</span> is a next-generation learning
              platform designed to empower every learner.
            </p>
  
            <p>
              We go beyond traditional education by creating a space where
              knowledge meets expression — where learning isn’t just about
              mastering concepts, but about discovering your voice.
            </p>
  
            <p>
              Whether you're a student exploring new skills, a professional
              upskilling for your career, or a curious mind eager to grow,
              Arivox gives you the tools, community, and inspiration to learn
              fearlessly.
            </p>
  
            <p className="font-semibold text-gray-100 text-xl">
              Arivox — empowering minds to speak, learn, and grow.
            </p>
          </div>
        </div>
  
        {/* IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1000&q=80"
          alt="Learning Illustration"
          className="mt-14 w-full max-w-3xl rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
        />
  
        {/* Fade Animation */}
        <style>
          {`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(15px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeIn {
              animation: fadeIn 0.9s ease-out;
            }
          `}
        </style>
  
      </div>
    );
  }
  