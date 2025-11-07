import { Bell } from "lucide-react";
import { useEffect, useState } from "react";

export default function Topbar() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    try {
      const userString = localStorage.getItem("user");
      if (userString && userString !== "undefined" && userString !== "null") {
        const parsedUser = JSON.parse(userString);
        setCurrentUser(parsedUser);
      }
    } catch (err) {
      console.error("Error parsing user data:", err);
    }
  }, []);

  return (
    <header className="bg-white shadow-md h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <h2 className="text-xl font-semibold text-[#006881]">Admin Dashboard</h2>

      <div className="flex items-center space-x-4">
        <button className="relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            3
          </span>
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold border">
            {currentUser?.name?.charAt(0)?.toUpperCase() || currentUser?.email?.charAt(0)?.toUpperCase() || "A"}
          </div>
          <div>
            <p className="text-sm font-semibold">{currentUser?.name || currentUser?.email || "Admin"}</p>
            <p className="text-xs text-gray-500">{currentUser?.email && currentUser?.name ? currentUser.email : "Pharmacy"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
