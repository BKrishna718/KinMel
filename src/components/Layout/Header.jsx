import { Link } from "react-router";

const Header = ({ logoSrc = "/logo.jpg" }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logoSrc} alt="KinMel Logo" className="h-10 w-10 object-contain" />
          </Link>

          <nav className="hidden sm:flex items-center gap-6 shrink-0">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Home
            </Link>
            <Link to="/add" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Add Product
            </Link>
          </nav>

          <Link
            to="/login"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
