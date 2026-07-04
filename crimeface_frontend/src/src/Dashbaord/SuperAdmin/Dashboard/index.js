import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  FaUsers,
  FaEnvelopeOpenText,
  FaChartLine,
  FaPowerOff,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import Layout from "../Layout";
import {
  getAllAdmins,
  getAllMessages,
  getAllActivity,
  deleteAdminById,
  deleteMessageById,
} from "../../../Services/superadmin.services";

const SuperAdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);
  const [activityData, setActivityData] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [adminsRes, messagesRes, activityRes] = await Promise.all([
          getAllAdmins(),
          getAllMessages(),
          getAllActivity(),
        ]);

        const adminsData = adminsRes?.data || [];
        const messagesData = messagesRes?.data || [];
        const activityResponse = activityRes?.data || {};


        const activityLogs = activityResponse.logs || [];
        const totalActivityCount = activityResponse.count || 0;

        console.log("graph data", activityLogs);

        setAdmins(adminsData);
        setMessages(messagesData);

        const logsData = activityLogs.map((act, i) => ({
          id: act._id || i + 1,
          admin: act.adminName || "Unknown",
          action: act.action || "Performed an action",
          time: act.time || "N/A",
        }));

        const activityMap = {};

        activityLogs.forEach((log) => {
          const date = new Date(log.timestamp);
          const day = date.toLocaleDateString("en-US", { weekday: "short" });

          if (!activityMap[day]) {
            activityMap[day] = 0;
          }
          activityMap[day] += 1;
        });


        const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        const formattedActivity = daysOfWeek.map(day => ({
          name: day,
          actions: activityMap[day] || 0,
        }));

        setActivityData(formattedActivity);

        setStats([
          {
            title: "Total Admins",
            value: adminsData.length,
            color: "from-blue-500 to-cyan-400",
            icon: <FaUsers />,
          },
          {
            title: "Messages",
            value: messagesData.length,
            color: "from-green-400 to-emerald-300",
            icon: <FaEnvelopeOpenText />,
          },
          {
            title: "Activities",
            value: totalActivityCount,
            color: "from-purple-500 to-pink-400",
            icon: <FaChartLine />,
          },
          {
            title: "System Logs",
            value: logsData.length,
            color: "from-red-500 to-orange-400",
            icon: <FaPowerOff />,
          },
        ]);
      } catch (error) {
        console.error("Error loading dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleEditAdmin = (admin) => {
    alert(`Edit admin: ${admin.name}`);
  };

  const handleDeleteAdmin = async (admin) => {
    if (!window.confirm(`Delete admin ${admin.name}? This cannot be undone.`))
      return;

    try {
      await deleteAdminById(admin._id);
      setAdmins((prev) => prev.filter((a) => a._id !== admin._id));
    } catch (err) {
      console.error("Failed to delete admin:", err);
    }
  };

  const handleDeleteMessage = async (msg) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      await deleteMessageById(msg._id);
      setMessages((prev) => prev.filter((m) => m._id !== msg._id));
    } catch (err) {
      console.error("Failed to delete message:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-[#0f1724] to-[#0b1220]">
        <div className="animate-spin border-4 border-t-cyan-400 border-gray-700 rounded-full w-12 h-12" />
      </div>
    );
  }

  return (
    <Layout>
      <main className="p-4 md:p-6 space-y-6 text-white">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.06 }}
              className={`p-4 rounded-xl shadow-lg transform transition hover:scale-105 bg-gradient-to-r ${s.color}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs opacity-80">{s.title}</div>
                  <div className="text-2xl font-bold mt-1">{s.value}</div>
                </div>
                <div className="text-3xl opacity-80">{s.icon}</div>
              </div>
            </motion.div>
          ))}
        </div>


        <div className="bg-black/30 border border-white/5 rounded-xl p-4">
          <h3 className="text-lg text-cyan-300 font-semibold mb-3">
            Weekly Admin Activity
          </h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    background: "#0b1220",
                    border: "none",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="actions" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>


        <section className="bg-black/30 border border-white/5 rounded-xl p-4">
          <h3 className="text-lg text-cyan-300 font-semibold mb-3">
            Admin List
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-gray-200">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                  <th className="py-2">Status</th>
                  <th className="py-2 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((a) => (
                  <tr
                    key={a._id}
                    className="border-b border-gray-800 hover:bg-cyan-500/6"
                  >
                    <td className="py-3">{a.fullName}</td>
                    <td>{a.email}</td>
                    <td>{a.role}</td>
                    <td
                      className={`py-3 ${a.status === "Active"
                        ? "text-green-400"
                        : "text-red-400"
                        }`}
                    >
                      {a.status}
                    </td>
                    <td className="py-3 text-center">
                      <div className="relative group inline-block">
                        <button
                          disabled={true}
                          onClick={() => handleEditAdmin(a)}
                          className="mr-3 text-yellow-400 hover:scale-110 inline-block"
                        >
                          <FaEdit />
                        </button>
                        <span
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block
               bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap"
                        >
                          Cannot delete (disabled)
                        </span>
                      </div>

                      <div className="relative group inline-block">
                        <button
                          disabled={true}
                          onClick={() => handleDeleteAdmin(a)}
                          className="text-red-400 hover:scale-110 inline-block"
                        >
                          <FaTrash />
                        </button>
                        <span
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block
               bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap"
                        >
                          Cannot delete (disabled)
                        </span>
                      </div>


                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>


        <section className="bg-black/30 border border-white/5 rounded-xl p-4 mb-10">
          <div className="flex items-center gap-2 mb-3">
            <FaEnvelopeOpenText className="text-cyan-300" />
            <h3 className="text-lg text-cyan-300 font-semibold">
              Contact Messages
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-gray-200">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Message</th>
                  <th className="py-2 text-center">Delete</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr
                    key={m._id}
                    className="border-b border-gray-800 hover:bg-cyan-500/6"
                  >
                    <td className="py-3">{m.fullName}</td>
                    <td>{m.email}</td>
                    <td className="py-3 text-gray-300">{m.message}</td>
                    <td className="py-3 text-center">
                      <div className="relative group inline-block">
                        <button
                          disabled={true}
                          onClick={() => handleDeleteMessage(m)}
                          className="text-red-400"
                        >
                          <FaTrash />
                        </button>
                        <span
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block
               bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap"
                        >
                          Cannot delete (disabled)
                        </span>
                      </div>


                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default SuperAdminDashboard;