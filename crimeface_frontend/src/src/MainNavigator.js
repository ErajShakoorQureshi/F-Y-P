import { Routes, Route, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";


import LandingPage from "./LandingPage/Index";
import LearnMore from "./LandingPage/OtherPages/LearnMore";


import Login from "./Auths/Login";
import Register from "./Auths/Register";
import SLogin from "./Auths/Slogin";


import SuperAdminDashboard from "./Dashbaord/SuperAdmin/Dashboard";
import AdminDashboard from "./Dashbaord/Admin";


import Admins from "./Dashbaord/SuperAdmin/pages/Admins";
import Activities from "./Dashbaord/SuperAdmin/pages/Activities";
import Messages from "./Dashbaord/SuperAdmin/pages/Messages";
import Notifications from "./Dashbaord/SuperAdmin/pages/Notifications";
import Finalization from "./Dashbaord/Admin/finalization";

import ProfileScreen from "./Dashbaord/Admin/Profile";


import { useAuthContext } from "./contexts/AuthContext";

const MainNavigator = () => {
  const { user, loading } = useAuthContext();


  const ProtectedRoute = ({ element, allowedRoles }) => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-screen bg-gray-50">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-gray-600 text-sm">
              Checking authorization...
            </p>
          </div>
        </div>
      );
    }

    if (!user) {
      return <Navigate to="/auth/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={window.location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {element}
        </motion.div>
      </AnimatePresence>
    );
  };

  // ✅ Main Routes
  return (
    <AnimatePresence mode="wait">
      <Routes>
      
        <Route path="/" element={<LandingPage />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/Slogin" element={<SLogin />} /> 

        
        <Route
          path="/super-admin-dashboard"
          element={
            <ProtectedRoute
              element={<SuperAdminDashboard />}
              allowedRoles={["superadmin"]}
            />
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute
              element={<AdminDashboard />}
              allowedRoles={["admin", "superadmin"]}
            />
          }
        />

        <Route
          path="/user-profile"
          element={
            <ProtectedRoute
              element={<ProfileScreen />}
              allowedRoles={["admin", "superadmin"]}
            />
          }
        />

        
        <Route
          path="/final-image"
          element={
            <ProtectedRoute
              element={<Finalization />}
              allowedRoles={["admin", "superadmin"]}
            />
          }
        />

        
        <Route
          path="/super-admin/notifications"
          element={<Notifications />}
        />
        <Route path="/super-admin/messages" element={<Messages />} />
        <Route path="/super-admin/activities" element={<Activities />} />
        <Route path="/super-admin/admins-list" element={<Admins />} />

        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export default MainNavigator;
