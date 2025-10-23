import { Link, Outlet } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src={logo} 
                alt="SustainLink Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-bold text-primary">SustainLink</span>
            </Link>
            
            <div className="hidden md:flex space-x-8">
              <Link to="/" className="text-textDark hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/find-partners" className="text-textDark hover:text-primary transition-colors">
                Find Partners
              </Link>
              <Link to="/dashboard" className="text-textDark hover:text-primary transition-colors">
                Explore Impact
              </Link>
              <Link to="/verified" className="text-textDark hover:text-primary transition-colors">
                Verified
              </Link>
            </div>

            <Link
              to="/register"
              className="bg-primary text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">SustainLink</p>
            <p className="text-gray-400 text-sm">Empowering Collaboration. Accelerating Impact.</p>
            <p className="text-gray-500 text-xs mt-4">© 2025 SUSTAINOVATE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
