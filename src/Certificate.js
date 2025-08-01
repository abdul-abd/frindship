import React from "react";
import { motion } from "framer-motion";

export default function Certificate() {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center text-center text-white">
      {/* Certificate Card */}
      <motion.div
        className="bg-white text-pink-600 rounded-3xl shadow-2xl p-8 max-w-lg border-4 border-pink-300"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <h1 className="text-3xl font-bold mb-4">🎉 Friendship Certificate 🎉</h1>
        <p className="text-lg mb-6">
          This is to certify that <span className="font-bold text-pink-500">Lavanya </span>  
           is officially the <span className="font-bold"> Bestest Best Friend </span>  
           in the entire Universe! 🌎💖  
        </p>
        <p className="text-md italic">Awarded by: Someone Who Always Cares for You 🌸</p>
      </motion.div>
    </div>
  );
}
