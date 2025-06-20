import { NavLink } from "react-router-dom";
import {
  Search,
  MapPin,
  Building,
  Hotel,
  Route,
  UtensilsCrossed,
  Settings,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white shadow-lg">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2 text-blue-500 mb-6">
            <MapPin className="w-5 h-5" />
            <span className="font-medium">Guide To Egypt</span>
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
            to="/create-place"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-blue-500"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Building className="w-5 h-5" />
            <span className="font-medium">Create Place</span>
          </NavLink>

          {/* Create Hotel */}
          <NavLink
            to="/create-hotel"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-blue-500"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Hotel className="w-5 h-5" />
            <span className="font-medium">Create Hotel</span>
          </NavLink>

          {/* Create Plan */}
          <NavLink
            to="/create-plan"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-blue-500"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Route className="w-5 h-5" />
            <span className="font-medium">Create Plan</span>
          </NavLink>

          {/* Create Restaurant */}
          <NavLink
            to="/create-restaurant"
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "text-white bg-blue-500"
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
                  ? "text-white bg-blue-500"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Setting</span>
          </NavLink>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8">
        <div className="bg-white rounded-lg shadow-sm h-full flex items-center justify-center">
          <div className="text-center text-gray-500">
            <Building className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">
              Select an option from the sidebar to get started
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
