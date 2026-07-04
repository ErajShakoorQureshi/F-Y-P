
import { motion } from "framer-motion";
import {
  FaHome,
  FaUsers,
  FaClipboardList,
  FaEnvelopeOpenText,
  FaUserShield,
  FaBell,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const items = [
  { label: "Dashboard", icon: <FaHome />, path: "/super-admin-dashboard" },
  { label: "Admins", icon: <FaUsers />, path: "/super-admin/admins-list" },
  { label: "Logs", icon: <FaClipboardList />, path: "/super-admin/activities" },
  { label: "Messages", icon: <FaEnvelopeOpenText />, path: "/super-admin/messages" },
  { label: "Notification", icon: <FaBell />, path: "/super-admin/notifications" },
];

const Sidebar = ({ open, onClose }) => {
  const location = useLocation();

  return (
    <>
 
      <aside className="hidden md:block w-64">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="h-full p-6 bg-black/30 backdrop-blur-lg rounded-r-2xl border-r border-white/10"
        >

          <div className="mb-8 flex items-center gap-3 text-cyan-300">
            <FaUserShield />
            <h2 className="text-lg font-semibold">SuperAdmin</h2>
          </div>


          <nav className="space-y-2">
            {items.map((it, i) => (
              <Link
                key={i}
                to={it.path}
                className={`flex items-center gap-3 text-gray-200 p-2 rounded-lg transition-all duration-200 ${
                  location.pathname === it.path
                    ? "bg-cyan-500/20 text-cyan-300 shadow-md"
                    : "hover:bg-cyan-500/10 hover:text-cyan-200"
                }`}
              >
                <div className="text-lg">{it.icon}</div>
                <div className="font-medium">{it.label}</div>
              </Link>
            ))}
          </nav>
        </motion.div>
      </aside>


      <motion.div
        initial={{ x: open ? 0 : -300 }}
        animate={{ x: open ? 0 : -300 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={`fixed top-0 left-0 z-40 h-full w-64 p-6 bg-black/90 backdrop-blur-lg md:hidden`}
      >

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <FaUserShield />
            <span className="font-semibold">SuperAdmin</span>
          </div>
          <button onClick={onClose} className="text-lg p-2 text-white">
            ✕
          </button>
        </div>

  
        <nav className="space-y-2">
          {items.map((it, i) => (
            <Link
              key={i}
              to={it.path}
              onClick={onClose}
              className={`flex items-center gap-3 text-gray-200 p-3 rounded-lg transition-all duration-200 ${
                location.pathname === it.path
                  ? "bg-cyan-500/20 text-cyan-300 shadow-md"
                  : "hover:bg-cyan-500/10 hover:text-cyan-200"
              }`}
            >
              <div className="text-lg">{it.icon}</div>
              <div className="font-medium">{it.label}</div>
            </Link>
          ))}
        </nav>
      </motion.div>

      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;
