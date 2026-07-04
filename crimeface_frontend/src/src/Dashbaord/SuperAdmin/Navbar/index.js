import React, { useState, useEffect } from "react";
import { FaBars, FaBell, FaUserCircle } from "react-icons/fa";
import { useAuthContext } from "../../../contexts/AuthContext";
import { getAllNotifications } from "../../../Services/superadmin.services";

const SuperAdminNavbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuthContext();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await getAllNotifications();
      setNotifications(res?.data?.notifications || []);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchNotifications();
  }, []);

  
  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
    window.location.href = "/auth/login";
  };


  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <>
     
      <nav className="flex items-center justify-between gap-4 bg-black/20 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg relative">
       
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-2 rounded-lg bg-black/30 hover:bg-black/40 transition"
          >
            <FaBars className="text-cyan-300" />
          </button>
          <h1 className="text-xl md:text-2xl font-semibold text-cyan-300">
            {user?.fullName ? `Super Admin, ${user.fullName}` : "Super Admin"}
          </h1>
        </div>

        
        <div className="flex items-center gap-3 relative">
          
          <button
            className="relative p-2 rounded-lg bg-black/30 hover:bg-black/40 transition"
            onClick={() => setShowNotifications(true)}
          >
            <FaBell className="text-cyan-300 text-lg" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

         
          <div
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-2 p-2 rounded-lg bg-black/30 hover:bg-black/40 cursor-pointer transition"
          >
            <FaUserCircle className="text-2xl text-cyan-300" />
            <div className="hidden sm:block">
              <p className="text-white text-sm font-medium">Logout</p>
            </div>
          </div>
        </div>
      </nav>

      
      {showNotifications && (
        <div className="fixed inset-0 bg-black/40 z-50 flex justify-end items-start pt-16 pr-6">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-80 max-h-[70vh] overflow-y-auto animate-fadeIn">
           
            <div className="flex justify-between items-center px-4 py-3 bg-gray-100 border-b">
              <h2 className="font-semibold text-gray-800">Notifications</h2>
              <button
                onClick={() => setShowNotifications(false)}
                className="text-gray-500 hover:text-gray-700 text-sm font-medium"
              >
                ✕
              </button>
            </div>

            
            <div className="divide-y">
              {loading ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  Loading notifications...
                </div>
              ) : notifications.length > 0 ? (
                notifications.map((n) => (
                  <div
                    key={n._id}
                    className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${
                      n.isRead ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <p
                      className={`text-sm ${
                        n.isRead ? "text-gray-600" : "text-gray-800 font-medium"
                      }`}
                    >
                      {n.message || "New Notification"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-4 text-sm text-gray-500 text-center">
                  No new notifications
                </div>
              )}
            </div>

           
            <button
              className="w-full py-2 text-sm text-cyan-600 hover:bg-gray-100 border-t"
              onClick={() => (window.location.href = "/superadmin/notifications")}
            >
              View All
            </button>
          </div>
        </div>
      )}

 
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-sm text-center animate-fadeIn">
            <h2 className="text-lg font-semibold mb-3">Logout</h2>
            <p className="text-gray-600 mb-5">
              Are you sure you want to logout?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SuperAdminNavbar;
