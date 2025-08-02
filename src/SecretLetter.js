import React from "react";
import { motion } from "framer-motion";

export default function SecretLetter({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <motion.div
        className="bg-white rounded-3xl p-6 max-w-md text-center shadow-2xl relative"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-pink-600 mb-4">💌 Secret Letter 💌</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Thank you for being my <b>bestest best friend ever</b> 💖. <br />
          No matter where life takes us, remember… <br />
          You will always have a <b>special place in my heart</b> 🌸💫
        </p>
        <p className="text-lg text-pink-500 mb-4">– Forever your caring friend 💌</p>
        <button
          className="mt-4 px-4 py-2 bg-pink-500 text-white rounded-full shadow hover:bg-pink-600"
          onClick={onClose}
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}
