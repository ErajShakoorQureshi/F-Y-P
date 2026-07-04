import React, { useEffect, useState } from "react";
import { updateAdminName, getAdminById } from "../../../Services/user.services";
import { useAuthContext } from "../../../contexts/AuthContext";
import { Header } from "../components/Header";
import { motion } from "framer-motion";
import { Camera, Save, User, Mail, Shield, CheckCircle } from "lucide-react";

const ProfileScreen = () => {
  const { user, login } = useAuthContext();
  const [admin, setAdmin] = useState(null);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchAdminData(user.id);
    }
  }, [user]);

  const fetchAdminData = async (id) => {
    try {
      setLoading(true);
      const res = await getAdminById(id);
      setAdmin(res.admin);
      setNewName(res.admin.fullName);
    } catch (error) {
      console.error("Error fetching admin:", error);
      alert("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!newName.trim()) {
      return alert("Name cannot be empty");
    }
    try {
      setLoading(true);
      const res = await updateAdminName(user.id, newName);
      setAdmin(res.admin);
      login({ ...user, fullName: res.admin.fullName });
      setIsEditing(false);
      alert("Name updated successfully!");
    } catch (error) {
      console.error("Error updating name:", error);
      alert(error.response?.data?.message || "Failed to update name");
    } finally {
      setLoading(false);
    }
  };

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "text-green-400 bg-green-900/30 border-green-600";
      case "inactive":
        return "text-red-400 bg-red-900/30 border-red-600";
      default:
        return "text-gray-400 bg-gray-900/30 border-gray-600";
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0b1e2a] flex items-center justify-center">
        <div className="text-white text-lg">Please log in first.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1e2a]">
      <Header />
      
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
         
          <div className="h-64 bg-gradient-to-r from-blue-700/80 to-purple-800/80 rounded-2xl relative overflow-hidden border border-gray-700">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute bottom-6 right-6">
              <button className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 border border-white/20">
                <Camera size={16} />
                Change Cover
              </button>
            </div>
          </div>

          
          <div className="flex items-end justify-between -mt-20 px-6">
            
            <div className="flex items-end gap-6">
              <div className="relative">
                <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold border-4 border-[#0b1e2a] shadow-2xl">
                  {getInitial(admin?.fullName || user.fullName)}
                </div>
                <button className="absolute bottom-3 right-3 bg-blue-600 hover:bg-blue-700 p-2 rounded-full shadow-lg border border-blue-400 transition-all duration-200">
                  <Camera size={16} className="text-white" />
                </button>
              </div>
              
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-white mb-2">
                  {admin?.fullName || user.fullName}
                </h1>
                <p className="text-gray-300 flex items-center gap-2 text-lg">
                  <Mail size={18} />
                  {admin?.email || user.email}
                </p>
              </div>
            </div>

            
            <div className="mb-6">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all duration-200 shadow-lg"
                >
                  <User size={18} />
                  Edit Profile
                </button>
              ) : (
                <button
                  onClick={handleUpdate}
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all duration-200 disabled:opacity-50 shadow-lg"
                >
                  <Save size={18} />
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              )}
            </div>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6">
          
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white border-b border-gray-700 pb-3">
                Personal Information
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                      placeholder="Enter your full name"
                    />
                  ) : (
                    <div className="bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white">
                      {admin?.fullName}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                    <Mail size={16} />
                    Email Address
                  </label>
                  <div className="bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-gray-300">
                    {admin?.email}
                  </div>
                </div>
              </div>
            </div>

           
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white border-b border-gray-700 pb-3">
                Account Information
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                    <Shield size={16} />
                    Role
                  </label>
                  <div className="bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-gray-300 capitalize">
                    {admin?.role}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Status
                  </label>
                  <div className={`border rounded-lg px-4 py-3 capitalize font-medium flex items-center gap-2 ${getStatusColor(admin?.status)}`}>
                    <CheckCircle size={16} />
                    {admin?.status}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Member Since
                  </label>
                  <div className="bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-gray-300">
                    {new Date(admin?.createdAt || Date.now()).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {loading && (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileScreen;