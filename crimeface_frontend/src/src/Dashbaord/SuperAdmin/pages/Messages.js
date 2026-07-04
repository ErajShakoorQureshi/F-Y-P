import React, { useEffect, useState } from "react";
import Layout from "../Layout";
import {
  getAllMessages,
  getMessageById,
  deleteAllMessages,
  deleteMessageById,
} from "../../../Services/superadmin.services";
import { FaTrash, FaEnvelopeOpenText, FaSync } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // 🟢 Fetch Messages
  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await getAllMessages();
      setMessages(res?.data || []);
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Failed to load messages. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // 🔴 Delete one message
  const handleDelete = async () => {
    if (!selectedMessage) return;
    try {
      await deleteMessageById(selectedMessage._id);
      setShowDeleteModal(false);
      fetchMessages();
    } catch (err) {
      console.error("Error deleting message:", err);
      alert("Failed to delete message.");
    }
  };

  // 🧹 Delete all messages
  const handleDeleteAll = async () => {
    if (!window.confirm("Are you sure you want to delete ALL messages?")) return;
    try {
      await deleteAllMessages();
      fetchMessages();
    } catch (err) {
      console.error("Error deleting all messages:", err);
      alert("Failed to delete all messages.");
    }
  };

  // 👁️ View message details
  const handleView = async (id) => {
    try {
      const res = await getMessageById(id);
      setSelectedMessage(res?.data);
      setShowViewModal(true);
    } catch (err) {
      console.error("Error fetching message:", err);
      alert("Failed to fetch message details.");
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-cyan-300 flex items-center gap-2">
            <FaEnvelopeOpenText /> User Messages
          </h1>
          <div className="flex gap-3">
            <button
              onClick={fetchMessages}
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
                  {/* <th className="py-3 px-4 text-left">Subject</th> */}
                  <th className="py-3 px-4 text-left">Message</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.length > 0 ? (
                  messages.map((msg, index) => (
                    <tr
                      key={msg._id}
                      className="border-b border-white/10 hover:bg-white/5 transition"
                    >
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4">{msg.fullName}</td>
                      <td className="py-3 px-4">{msg.email}</td>
                      {/* <td className="py-3 px-4">{msg.subject}</td> */}
                      <td className="py-3 px-4 truncate max-w-[200px]">{msg.message}</td>
                      <td className="py-3 px-4 flex items-center justify-center gap-3">
                        <button
                          className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 transition"
                          onClick={() => handleView(msg._id)}
                        >
                          View
                        </button>
                        <button
                          className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-400 transition"
                          onClick={() => {
                            setSelectedMessage(msg);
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
                      No messages found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>


      <AnimatePresence>
        {showViewModal && selectedMessage && (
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
              className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md text-gray-800"
            >
              <h2 className="text-lg font-semibold mb-3 text-cyan-700">Message Details</h2>
              <div className="text-left space-y-2">
                <p><strong>From:</strong> {selectedMessage.fullName}</p>
                <p><strong>Email:</strong> {selectedMessage.email}</p>
                <p><strong>Subject:</strong> {selectedMessage.subject}</p>
                <p><strong>Message:</strong></p>
                <p className="bg-gray-100 p-3 rounded-lg">{selectedMessage.message}</p>
              </div>
              <div className="mt-5 text-right">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-medium transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

     
      <AnimatePresence>
        {showDeleteModal && selectedMessage && (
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
              <h2 className="text-lg font-semibold mb-3 text-gray-800">Delete Message</h2>
              <p className="text-gray-600 mb-5">
                Are you sure you want to delete this message from{" "}
                <span className="font-medium">{selectedMessage.fullName}</span>?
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
    </Layout>
  );
};

export default Messages;
