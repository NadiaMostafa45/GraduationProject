import Logo from "../../assets/Logo.jpg";
import {  NavLink } from "react-router-dom";
const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex gap-4 text-[#4f9ed2] font-bold text-lg">
          <img src={Logo} alt="" className="w-5 h-6" /> Guide To Egypt
        </div>

        {/* Navigation */}
        <nav className="space-x-8 font-medium">
          <NavLink to="/Home" className="main hover:text-[#4f9ed2]">
            Ra7ala
          </NavLink>
          <NavLink to="/Home/discover" className="main hover:text-[#4f9ed2]">
            Discover
          </NavLink>
          <NavLink to="/Home/cities" className="main hover:text-[#4f9ed2]">
            Cities
          </NavLink>
          <NavLink to="/Home/plans" className="main hover:text-[#4f9ed2]">
            Plans
          </NavLink>
          <NavLink to="/Home/tour-guide" className="main hover:text-[#4f9ed2]">
            Tour Guide
          </NavLink>
        </nav>

        {/* User Section */}
        <div className="flex items-center space-x-3">
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            height="1.3em"
            width="1.3em"
          >
            <path d="M19.4 14.9C20.2 16.4 21 17 21 17H3s3-2 3-9c0-3.3 2.7-6 6-6 .7 0 1.3.1 1.9.3M10.3 21a1.94 1.94 0 003.4 0" />
            <path d="M21 8 A3 3 0 0 1 18 11 A3 3 0 0 1 15 8 A3 3 0 0 1 21 8 z" />
          </svg>
          <span className="text-gray-600">Welcome Back</span>
          <img
            src="https://th.bing.com/th/id/R.ba8fe1a0fc14ceffe284896f1ecb6ab7?rik=EPoQwKIZoZbTEQ&pid=ImgRaw&r=0"
            alt="User"
            className="w-10 h-10 rounded-full border border-gray-300"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
