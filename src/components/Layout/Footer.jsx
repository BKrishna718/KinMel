import { useState } from "react";
import { Link } from "react-router";

const Footer = ({ logoSrc = "/logo.jpg" }) => {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedback, setFeedback] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your feedback!");
    setFeedback({ name: "", email: "", message: "" });
    setFeedbackOpen(false);
  };

  return (
    <footer className="bg-white border-t border-gray-400 shadow-4xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={logoSrc} alt="KinMel Logo" className="h-15 w-15 object-contain" />
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </Link>
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Products
            </Link>
            <span className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
              Contact Us
            </span>
          </nav>

          <button
            onClick={() => setFeedbackOpen((prev) => !prev)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Feedback
          </button>
        </div>

        {feedbackOpen && (
          <form onSubmit={handleSubmit} className="border-t border-gray-200 py-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={feedback.name}
                onChange={(e) => setFeedback((f) => ({ ...f, name: e.target.value }))}
                required
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="email"
                placeholder="Email"
                value={feedback.email}
                onChange={(e) => setFeedback((f) => ({ ...f, email: e.target.value }))}
                required
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <textarea
              placeholder="Write Feedback"
              value={feedback.message}
              onChange={(e) => setFeedback((f) => ({ ...f, message: e.target.value }))}
              required
              rows={3}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 resize-none"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Submit
            </button>
          </form>
        )}
      </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-gray-500">
          &copy; 2026 KinMel. All rights reserved.
        </div>
    </footer>
  );
};

export default Footer;
