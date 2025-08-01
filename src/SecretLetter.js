import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SecretLetter({ show }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <motion.div
        className="bg-white rounded-2xl p-6 max-w-md shadow-2xl border-4 border-pink-300 text-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <h2 className="text-2xl text-pink-500 font-bold mb-2">💌 A Secret Letter 💌</h2>
        <p className="text-gray-700">
          Lavanya, this website was made only for you because you are the most special part of my life.
          🌸💖 Keep smiling always, because your smile makes the world brighter!
        </p>
      </motion.div>
    </div>
  );
}
