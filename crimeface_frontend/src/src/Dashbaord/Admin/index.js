import React, { useState, useEffect } from "react";
import SidebarItems from "./SidebarItems";
import Home from "./Home";
import { trackUserActivity } from "../../Services/user.services"; 
import { Header } from "./components/Header";

const DashboardLayout = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");

  const handleImageSelect = (imgSrc) => {
    setSelectedImage(imgSrc);
    setTimeout(() => setSelectedImage(null), 100);
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await trackUserActivity(token);
        setDashboardData(data);
      } catch (err) {
        console.error("Error loading dashboard data:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchDashboardData();
  }, [token]);

  if (loading) return <p className="text-center mt-8 text-gray-300">Loading dashboard...</p>;
  if (error) return <p className="text-center text-red-500 mt-8">{error}</p>;

  return (
    <div className="flex h-screen bg-[#0b1120] text-white overflow-hidden">
      
      <Header />

      
      <div className="pt-14"> 
        <SidebarItems onImageSelect={handleImageSelect} />
      </div>

      
      <div className="flex-1 pt-14 overflow-hidden">
        <Home selectedImage={selectedImage} dashboardData={dashboardData} />
      </div>
    </div>
  );
};

export default DashboardLayout;
