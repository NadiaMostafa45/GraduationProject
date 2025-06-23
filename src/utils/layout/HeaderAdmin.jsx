import { NavLink } from "react-router-dom";
import {
  Search,
  Building,
  Hotel,
  Route,
  UtensilsCrossed,
  Settings,
} from "lucide-react";
import Logo from "../../assets/Logo-removebg-preview (1).png";
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex shadow-lg">
      {/* Sidebar */}
      <div className="w-80 bg-slate-200 shadow-lg">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-4 text-[#4f9ed2] font-bold text-lg">
            <img src={Logo} alt="Logo" className="w-16 h-16" />
            <span>R7alah</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-6">Dash Board</h1>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Menu Items */}
        <div className="p-4 space-y-2">
          {/* Create Place */}
          <NavLink
            to="/CreateNewPlace"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-[#275878]"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Building className="w-5 h-5" />
            <span className="font-medium">Create Place</span>
          </NavLink>
           {/* Create City */}
          <NavLink
            to="/CreateNewCity"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-[#275878]"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Hotel className="w-5 h-5" />
            <span className="font-medium">Create City</span>
          </NavLink>

          {/* Create Hotel */}
          <NavLink
            to="/CreateNewHotel"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-[#275878]"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Hotel className="w-5 h-5" />
            <span className="font-medium">Create Hotel</span>
          </NavLink>


          {/* Create Plan */}
          <NavLink
            to="/CreateNewPlan"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-[#275878]"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Route className="w-5 h-5" />
            <span className="font-medium">Create Plan</span>
          </NavLink>

          {/* Create Restaurant */}
          <NavLink
            to="/CreateNewRestuarant"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-[#275878]"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <UtensilsCrossed className="w-5 h-5" />
            <span className="font-medium">Create Restaurant</span>
          </NavLink>
        </div>

        {/* Settings at bottom */}
        <div className="absolute bottom-6 left-4 right-4">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-[#275878]"
                  : "text-gray-700 "
              }`
            }
          >
            <Settings className="w-5 h-5" />
            <span className="block font-medium">Setting</span>
          </NavLink>
        </div>
      </div>

     
    </div>
  );
}
