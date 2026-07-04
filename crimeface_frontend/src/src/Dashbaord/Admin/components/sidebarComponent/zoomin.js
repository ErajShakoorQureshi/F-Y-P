import React from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';

const ZoomInButton = ({ onZoomIn }) => {
  const handleZoomIn = () => {
    console.log("Zoom in activated");
    if (onZoomIn) onZoomIn();
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleZoomIn}
      className="flex items-center gap-3 px-4 py-2.5 
                 bg-[#1c2a3a] hover:bg-[#22354a] 
                 border border-[#2a3b4e] 
                 rounded-lg text-gray-300 hover:text-white 
                 transition-all duration-200 w-full"
    >
      <span className="text-teal-400">
        <ZoomIn className="w-5 h-5" />
      </span>
      <span className="font-medium">Zoom In</span>
    </motion.button>
  );
};

export default ZoomInButton;
