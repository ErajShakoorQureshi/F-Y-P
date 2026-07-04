import React, { useEffect, useState } from "react";
import Layout from "../Layout";
import {
  getAllAdmins,
  deleteAdminById,
  deleteAllAdmins,
  verifyAdmin,
} from "../../../Services/superadmin.services";
import { FaTrash, FaEdit, FaUserShield, FaSync } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Admins = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const res = await getAllAdmins();
      setAdmins(res?.data || []);
    } catch (err) {
      console.error("Error fetching admins:", err);
      setError("Failed to load admin data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedAdmin) return;
    try {
      await deleteAdminById(selectedAdmin._id);
      setShowDeleteModal(false);
      fetchAdmins();
    } catch (err) {
      console.error("Error deleting admin:", err);
      alert("Failed to delete admin.");
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm("Are you sure you want to delete ALL admins?")) return;
    try {
      await deleteAllAdmins();
      fetchAdmins();
    } catch (err) {
      console.error("Error deleting all admins:", err);
      alert("Failed to delete all admins.");
    }
  };

const handleUpdate = async () => {
  console.log("Selected Admin:", selectedAdmin);

  if (!selectedAdmin) return;

  try {
    
    await verifyAdmin(selectedAdmin._id, selectedAdmin.status);

    setShowEditModal(false);
    fetchAdmins();

  } catch (err) {
    console.error("Error updating admin:", err);
    alert("Failed to update admin status.");
  }
};



  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-cyan-300 flex items-center gap-2">
            <FaUserShield /> Manage Admins
          </h1>
          <div className="flex gap-3">
            <button
              onClick={fetchAdmins}
              className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 flex items-center gap-2 transition"
            >
              <FaSync /> Refresh
            </button>
            <button
              onClick={handleDeleteAll}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Delete All
            </button>
          </div>
        </div>

        {loading && <div className="text-center text-gray-400 py-10">Loading...</div>}
        {error && <div className="text-center text-red-500 py-4 font-medium">{error}</div>}

        {!loading && !error && (
          <div className="overflow-x-auto bg-black/30 border border-white/10 rounded-2xl shadow-lg">
            <table className="min-w-full text-sm text-gray-200">
              <thead className="bg-black/40 text-cyan-300">
                <tr>
                  <th className="py-3 px-4 text-left">#</th>
                  <th className="py-3 px-4 text-left">Full Name</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-left">Role</th>
                  <th className="py-3 px-4 text-left">Status</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.length > 0 ? (
                  admins.map((admin, index) => (
                    <tr
                      key={admin._id}
                      className="border-b border-white/10 hover:bg-white/5 transition"
                    >
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4">{admin.fullName}</td>
                      <td className="py-3 px-4">{admin.email}</td>
                      <td className="py-3 px-4 capitalize">{admin.role}</td>
                      <td
                        className={`py-3 px-4 font-medium ${
                          admin.status === "verified"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {admin.status}
                      </td>
                      <td className="py-3 px-4 flex items-center justify-center gap-3">
                        <button
                          className="p-2 rounded-lg bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-300 transition"
                          onClick={() => {
                            setSelectedAdmin({ ...admin });
                            setShowEditModal(true);
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-400 transition"
                          onClick={() => {
                            setSelectedAdmin(admin);
                            setShowDeleteModal(true);
                          }}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-6 text-gray-400 italic">
                      No admins found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {showDeleteModal && selectedAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-sm text-center"
            >
              <h2 className="text-lg font-semibold mb-3 text-gray-800">
                Delete Admin
              </h2>
              <p className="text-gray-600 mb-5">
                Are you sure you want to delete{" "}
                <span className="font-medium">{selectedAdmin.fullName}</span>?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && selectedAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-sm text-center"
            >
              <h2 className="text-lg font-semibold mb-3 text-gray-800">Edit Admin</h2>
              <p className="text-gray-600 mb-3">
                Update verification status for{" "}
                <span className="font-medium">{selectedAdmin.fullName}</span>
              </p>
              <select
                value={selectedAdmin.status}
                onChange={(e) =>
                  setSelectedAdmin({ ...selectedAdmin, status: e.target.value })
                }
                className="border rounded-lg w-full p-2 mb-4"
              >
                <option value="verified">Verified</option>
                <option value="unverified">Unverified</option>
              </select>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-medium transition"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Admins;
