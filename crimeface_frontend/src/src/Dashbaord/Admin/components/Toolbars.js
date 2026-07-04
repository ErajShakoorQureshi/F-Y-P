import React from "react";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCw, RefreshCw, Download } from "lucide-react";

const Toolbars = () => {

  const tools = [
    { name: "Zoom In", icon: <ZoomIn className="w-5 h-5" />, action: () => console.log("Zoom in") },
    { name: "Zoom Out", icon: <ZoomOut className="w-5 h-5" />, action: () => console.log("Zoom out") },
    { name: "Rotate", icon: <RotateCw className="w-5 h-5" />, action: () => console.log("Rotate") },
    { name: "Reset", icon: <RefreshCw className="w-5 h-5" />, action: () => console.log("Reset canvas") },
    { name: "Export", icon: <Download className="w-5 h-5" />, action: () => console.log("Export image") },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#101a29] border border-[#1f2d3d] rounded-2xl shadow-xl p-5 h-[500px] flex flex-col justify-between"
    >
      {/* Header */}
      <h2 className="text-xl font-semibold text-teal-400 mb-4 tracking-wide text-center">
        Tools Panel
      </h2>

      <div className="flex flex-col gap-3">
        {tools.map((tool) => (
          <motion.button
            key={tool.name}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={tool.action}
            className="flex items-center gap-3 px-4 py-2.5 bg-[#1c2a3a] hover:bg-[#22354a] border border-[#2a3b4e] rounded-lg text-gray-300 hover:text-white transition-all duration-200"
          >
            <span className="text-teal-400">{tool.icon}</span>
            <span className="font-medium">{tool.name}</span>
          </motion.button>
        ))}
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        Tip: Use tools to edit your image
      </p>
    </motion.div>
  );
};

export default Toolbars;