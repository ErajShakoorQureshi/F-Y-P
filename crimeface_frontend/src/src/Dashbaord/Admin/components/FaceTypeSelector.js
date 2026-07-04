
import faceTypes from "../../../data/FaceTypes";
import { motion } from "framer-motion";

export default function FaceTypeSelector({ onSelect, selectedFace }) {
  return (
    <div className="grid grid-cols-3 gap-6 p-6 bg-[#0e1726] text-white rounded-2xl shadow-inner">
      {faceTypes.map((face) => (
        <motion.div
          key={face.id}
          onClick={() => onSelect(face)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className={`cursor-pointer rounded-2xl p-4 text-center transition-all duration-300 border-2 ${
            selectedFace?.id === face.id
              ? "border-teal-400 bg-[#1c2a3a] shadow-[0_0_20px_#00bfa6]/30"
              : "border-[#2a3b4e] bg-[#1c2a3a] hover:border-teal-400 hover:shadow-[0_0_10px_#00bfa6]/20"
          }`}
        >
          <img
            src={face.image}
            alt={face.name}
            className="w-24 h-24 object-cover rounded-full mx-auto mb-3 border border-[#2a3b4e]"
          />
          <p
            className={`font-semibold tracking-wide ${
              selectedFace?.id === face.id
                ? "text-teal-400"
                : "text-gray-300 group-hover:text-white"
            }`}
          >
            {face.name}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {face.description || ""}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
