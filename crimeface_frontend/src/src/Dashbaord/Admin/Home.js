import React, { useState } from "react";
import FaceTypeSelector from "../Admin/components/FaceTypeSelector";
import FaceEditor from "./components/FaceEditor";
import Toolbars from "./components/Toolbars";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


export default function Home() {
  const [selectedFace, setSelectedFace] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleProcess = async () => {
    setIsProcessing(true);
    
    try {
   
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const dataUrl = window.getExportedFace?.();
      if (!dataUrl) {
        alert("Please wait, image not ready yet!");
        setIsProcessing(false);
        return;
      }

      
      const imageData = {
        dataUrl: dataUrl,
        timestamp: Date.now()
      };
      localStorage.setItem("processedImage", JSON.stringify(imageData));
      

      navigate("/final-image");
    } catch (error) {
      console.error("Error processing image:", error);
      alert("Error processing image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#0b1420] text-white overflow-y-auto p-6">
      {!selectedFace ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-5xl"
        >
          <h1 className="text-2xl font-semibold text-teal-400 mb-6 text-center">
            Select a Face Type to Start Editing
          </h1>
          <FaceTypeSelector
            onSelect={(face) => setSelectedFace(face)}
            selectedFace={selectedFace}
          />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-7xl flex flex-row items-start justify-between gap-6"
        >
          <div className="w-[75%] flex justify-center items-center bg-[#111a2b] rounded-2xl shadow-lg p-4">
            <FaceEditor selectedFace={selectedFace} />
          </div>

          <div className="w-[25%] flex flex-col gap-6 bg-[#131d2e] rounded-2xl shadow-md p-4">
            <Toolbars />

            <button
              onClick={handleProcess}
              disabled={isProcessing}
              className={`w-full py-3 bg-gradient-to-r from-teal-500 to-teal-400 text-white font-semibold rounded-xl transition-all shadow-md ${
                isProcessing 
                  ? "opacity-50 cursor-not-allowed" 
                  : "hover:from-teal-400 hover:to-teal-300"
              }`}
            >
              {isProcessing ? "Processing..." : "Process Image"}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}