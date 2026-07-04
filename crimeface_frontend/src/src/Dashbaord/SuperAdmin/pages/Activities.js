import React, { useEffect, useState } from "react";
import Layout from "../Layout";
import { getAllActivity, getActivityByAdmin } from "../../../Services/superadmin.services";
import { FaClock, FaUser, FaListAlt } from "react-icons/fa";

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("all");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchActivities();
  }, [filterType]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError("");

      let response;
      if (filterType === "mine") {
        response = await getActivityByAdmin();
      } else {
        response = await getAllActivity();
      }
      const data = response?.data?.logs;
      console.log(data)

      if (Array.isArray(data)) {
        setActivities(data);
      } else if (Array.isArray(data?.activities)) {
        setActivities(data.activities);
      } else if (Array.isArray(data?.data)) {
        setActivities(data.data);
      } else {
        console.warn("Unexpected data format:", data);
        setActivities([]);
      }
    } catch (err) {
      console.error("Error fetching activities:", err);
      setError("Failed to load activities. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-cyan-400 flex items-center gap-2">
            <FaListAlt className="text-cyan-300" /> Activities
          </h1>

          <div className="flex items-center gap-2 mt-3 sm:mt-0">
            <label className="text-gray-300 text-sm">Filter:</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-black/30 text-white border border-cyan-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <option value="all">All Activities</option>
              <option value="mine">My Activities</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-cyan-400"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-400 py-10">{error}</div>
        ) : activities.length === 0 ? (
          <div className="text-center text-gray-400 py-10">No activities found.</div>
        ) : (
          <div className="overflow-x-auto bg-black/20 backdrop-blur-md border border-cyan-500/20 rounded-xl shadow-lg">
            <table className="w-full text-sm text-gray-300">
              <thead className="bg-cyan-500/20 text-cyan-300 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Admin</th>
                  <th className="px-4 py-3 text-left">Action</th>
                  <th className="px-4 py-3 text-left">Action</th>
                  <th className="px-4 py-3 text-left">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-700/40 hover:bg-cyan-500/10 transition"
                  >
                    <td className="px-4 py-3 flex items-center gap-2">
                      <FaUser className="text-cyan-400" />
                      {activity.adminId?.fullName || "Unknown"}
                    </td>
                    <td className="px-4 py-3">{activity.action || "—"}</td>
                    <td className="px-4 py-3">{activity.method || "—"}</td>
                    <td className="px-4 py-3 flex items-center gap-2">
                      <FaClock className="text-cyan-400" />
                      {new Date(activity.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Activities;
