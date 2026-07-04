import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Search } from "lucide-react";
import imagesData from "../../data/images.json";

export default function SidebarItems({ onImageSelect }) {
  const [gender, setGender] = useState("men");
  const [searchTerm, setSearchTerm] = useState("");
  const partsData = imagesData || {};

  const handleDragStart = (event, src) => {
    event.dataTransfer.setData("partSrc", src);
  };

  
  const filteredParts = Object.keys(partsData).filter((partType) =>
    partType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-64 h-[calc(100vh-3.5rem)] bg-gradient-to-b from-[#0e1b25] via-[#112a34] to-[#0e1b25] shadow-2xl border-r border-[#133a3a]/30 p-4 overflow-y-auto rounded-tr-2xl">
      
      
      <div className="flex items-center gap-2 mb-6">
        <Sparkles size={18} className="text-teal-400 animate-pulse" />
        <h2 className="text-sm font-semibold text-gray-200 tracking-wide">
          Face Parts
        </h2>
      </div>

      
      <div className="flex justify-between mb-4 bg-[#17323a] p-1 rounded-xl backdrop-blur-sm shadow-inner">
        <button
          className={`w-1/2 py-1.5 rounded-lg font-medium transition-all ${
            gender === "men"
              ? "bg-gradient-to-r from-teal-500 to-teal-400 text-white shadow-md"
              : "text-gray-400 hover:text-white"
          }`}
          onClick={() => setGender("men")}
        >
          Men
        </button>
        <button
          className={`w-1/2 py-1.5 rounded-lg font-medium transition-all ${
            gender === "women"
              ? "bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-md"
              : "text-gray-400 hover:text-white"
          }`}
          onClick={() => setGender("women")}
        >
          Women
        </button>
      </div>

      
      <div className="relative mb-6">
        <Search
          size={16}
          className="absolute left-3 top-2.5 text-gray-400 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search parts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#17323a] text-sm text-gray-200 placeholder-gray-500 pl-9 pr-3 py-2 rounded-lg outline-none border border-transparent focus:border-teal-500 transition-all"
        />
      </div>

     
      {filteredParts.length > 0 ? (
        filteredParts.map((partType) => (
          <div key={partType} className="mb-8">
            <h3 className="text-xs uppercase tracking-wider text-gray-400 mb-3 border-b border-[#1e3943]/50 pb-1">
              {partType}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {partsData[partType][gender]?.map((src, idx) => (
                <motion.img
                  key={idx}
                  src={src}
                  alt={`${partType}-${idx}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, src)}
                  onClick={() => onImageSelect?.(src)}
                  whileHover={{ scale: 1.08 }}
                  className="w-20 h-20 object-contain rounded-xl bg-[#132a35] p-2 cursor-pointer hover:bg-[#17434a] hover:shadow-lg hover:shadow-teal-500/20 transition"
                />
              ))}
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-sm text-center mt-8">
          No parts found.
        </p>
      )}
    </div>
  );
}
