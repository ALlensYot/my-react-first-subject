import { NavLink } from "react-router";

export function Header() {
  return (
    <header className="bg-red-800 text-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-sm font-medium text-white hover:text-gray-200">
              LHOR
            </NavLink>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center flex flex-wrap items-center justify-between h-16  items-center  gap-5 flex-col md:flex-row gap-4 md:gap-8  ">
            <NavLink to="/" className="text-sm font-medium text-white-600 hover:text-gray-900 transition-colors">Home</NavLink>
            <NavLink to="/about" className="text-sm font-medium text-white-600 hover:text-gray-900 transition-colors">About</NavLink>
            <NavLink to="/project" className="text-sm font-medium text-white-600 hover:text-gray-900 transition-colors">Project</NavLink>
            <NavLink to="/contact" className="text-sm font-medium text-white-600 hover:text-gray-900 transition-colors">Contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}