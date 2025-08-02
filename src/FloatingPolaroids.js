import React from "react";
import { motion } from "framer-motion";

const images = [
  "/polaroids/lav1.jpg",
  "/polaroids/lav2.jpg",
  "/polaroids/lav3.jpg",
  "/polaroids/lav4.jpg",
   "/polaroids/lav5.jpg",
];

export default function FloatingPolaroids() {
  return (
    <div className="relative w-full h-full flex flex-wrap justify-center items-center gap-6 py-20">
      {images.map((img, index) => (
        <motion.div
          key={index}
          className="w-40 h-48 bg-white shadow-xl border-4 border-white rounded-lg overflow-hidden"
          initial={{ rotate: Math.random() * 20 - 10, y: 50, opacity: 0 }}
          animate={{
            y: [0, -10, 0],
            opacity: 1,
            rotate: Math.random() * 20 - 10,
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <img src={img} alt={`Polaroid ${index}`} className="w-full h-full object-cover" />
        </motion.div>
      ))}
    </div>
  );
}
