import { Link, Outlet } from "react-router-dom";

function SecondaryLayout(params) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <nav className="bg-gradient-to-r from-green-600 to-green-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex space-x-8">
              <Link
                to="/"
                className="text-white font-semibold hover:text-blue-100 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-white font-semibold hover:text-blue-100 transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-white font-semibold hover:text-blue-100 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-gray-300">© Diego Huarsaya</p>
        </div>
      </footer>
    </div>
  );
}

export default SecondaryLayout;
